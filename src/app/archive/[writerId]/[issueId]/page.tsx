import { notFound } from 'next/navigation';
import { writers, newsletters } from '@/lib/data';
import { format } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Lock } from 'lucide-react';

type IssuePageProps = {
  params: {
    writerId: string;
    issueId: string;
  };
  searchParams: {
    subscribed?: string;
  };
};

export default function IssuePage({ params, searchParams }: IssuePageProps) {
  const isSubscribed = searchParams.subscribed === 'true';

  const writer = writers.find((w) => w.id === params.writerId);
  const newsletter = newsletters.find((n) => n.id === params.issueId && n.writerId === params.writerId);

  if (!writer || !newsletter) {
    notFound();
  }

  const writerImage = PlaceHolderImages.find((p) => p.id === writer.avatarUrl);

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
      <header className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <Avatar asChild>
            <Link href={`/archive/${writer.id}`}>
              <AvatarImage src={writerImage?.imageUrl} alt={writer.name} />
              <AvatarFallback>{writer.name.charAt(0)}</AvatarFallback>
            </Link>
          </Avatar>
          <div>
            <h2 className="font-semibold text-foreground">
                <Link href={`/archive/${writer.id}`} className="hover:text-primary">{writer.name}</Link>
            </h2>
            <p className="text-sm text-muted-foreground">
              Published on {format(new Date(newsletter.publishedAt), 'MMMM d, yyyy')}
            </p>
          </div>
        </div>
        <h1 className="text-4xl font-headline font-bold text-foreground leading-tight">
          {newsletter.title}
        </h1>
      </header>

      <article className="prose prose-lg dark:prose-invert max-w-none prose-p:text-muted-foreground prose-headings:font-headline prose-headings:text-foreground">
        <p className="lead text-lg text-foreground">{newsletter.preview}</p>
        
        {isSubscribed ? (
            // Full content for subscribers
            <div className="whitespace-pre-wrap font-body text-base text-foreground/90">
                {newsletter.content.substring(newsletter.preview.length)}
            </div>
        ) : (
            // Paywall for non-subscribers
            <div className="relative mt-8">
                <div className="absolute top-0 h-24 w-full bg-gradient-to-b from-background to-transparent "></div>
                 <div className="blur-sm select-none">
                     <p>{newsletter.content.substring(newsletter.preview.length).split('.').slice(0, 5).join('.')}.</p>
                     <p>{newsletter.content.substring(newsletter.preview.length).split('.').slice(5, 10).join('.')}.</p>
                 </div>
                <Card className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-lg bg-card/80 backdrop-blur-sm">
                    <CardHeader className="text-center">
                        <div className="mx-auto bg-primary text-primary-foreground rounded-full p-3 w-fit mb-2">
                          <Lock className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-headline font-bold">Read the full story</h3>
                        <p className="text-muted-foreground">
                            Subscribe to {writer.name} to read this post and get access to the full archive.
                        </p>
                    </CardHeader>
                    <CardContent className="text-center">
                        <Button asChild size="lg">
                            <Link href={`/archive/${params.writerId}/${params.issueId}?subscribed=true`}>
                                Subscribe for ${writer.subscriptionPrice}/month
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        )}
      </article>

        {isSubscribed && (
            <div className="mt-12 text-center">
                <p className="text-muted-foreground">You are subscribed and reading the full issue.</p>
                <Button variant="link" asChild>
                    <Link href={`/archive/${params.writerId}/${params.issueId}`}>
                        View preview only
                    </Link>
                </Button>
            </div>
        )}
    </div>
  );
}
