import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Rss } from 'lucide-react';

import { writers, newsletters } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

type WriterArchivePageProps = {
  params: {
    writerId: string;
  };
};

export default function WriterArchivePage({ params }: WriterArchivePageProps) {
  const writer = writers.find((w) => w.id === params.writerId);
  if (!writer) {
    notFound();
  }

  const writerNewsletters = newsletters.filter(
    (n) => n.writerId === writer.id
  ).sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  const writerImage = PlaceHolderImages.find((p) => p.id === writer.avatarUrl);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Card className="mb-8 bg-card/50">
        <CardHeader className="flex flex-col md:flex-row items-start gap-6">
          <Avatar className="h-24 w-24 border">
            <AvatarImage src={writerImage?.imageUrl} alt={writer.name} />
            <AvatarFallback className="text-3xl">
              {writer.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <CardTitle className="text-3xl font-headline">{writer.name}</CardTitle>
            <CardDescription className="mt-2 text-base text-muted-foreground">
              {writer.bio}
            </CardDescription>
            <div className="mt-4 flex items-center gap-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Rss className="mr-2 h-4 w-4" /> Subscribe for ${writer.subscriptionPrice}/month
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>
      
      <h2 className="text-2xl font-headline font-bold mb-6">Past Issues</h2>
      <div className="grid gap-6">
        {writerNewsletters.map((newsletter) => (
          <Card key={newsletter.id} className="transition-all hover:shadow-md">
            <CardHeader>
                <Badge variant="outline" className="w-fit mb-2">
                    {format(new Date(newsletter.publishedAt), 'MMMM d, yyyy')}
                </Badge>
              <CardTitle className="font-headline text-xl">
                <Link href={`/archive/${writer.id}/${newsletter.id}`} className="hover:text-primary transition-colors">
                  {newsletter.title}
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{newsletter.preview}</p>
              <Button variant="link" asChild className="p-0 h-auto mt-4">
                <Link href={`/archive/${writer.id}/${newsletter.id}`}>
                  Read Preview <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
