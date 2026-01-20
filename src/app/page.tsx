import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { writers } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function DiscoverPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="p-4 sm:p-6">
        <h1 className="text-3xl font-headline font-bold text-foreground">
          Discover Writers
        </h1>
        <p className="text-muted-foreground mt-1">
          Find your next favorite newsletter and support independent creators.
        </p>
      </header>
      <main className="flex-1 p-4 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {writers.map((writer) => {
            const writerImage = PlaceHolderImages.find(p => p.id === writer.avatarUrl);
            return (
              <Card
                key={writer.id}
                className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <CardHeader className="flex-row gap-4 items-center">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={writerImage?.imageUrl} alt={writer.name} />
                    <AvatarFallback>{writer.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="font-headline text-xl">{writer.name}</CardTitle>
                    <CardDescription>
                       <Badge variant="secondary">${writer.subscriptionPrice}/month</Badge>
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-muted-foreground text-sm">{writer.bio}</p>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full">
                    <Link href={`/archive/${writer.id}`}>
                      View Archive & Subscribe <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}
