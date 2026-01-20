'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { Wand2, Copy, Loader2 } from 'lucide-react';
import { getCuratedContent } from './actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Curating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Find Related Content
        </>
      )}
    </Button>
  );
}

export default function PublishPage() {
  const initialState = { message: '' };
  const [state, dispatch] = useFormState(getCuratedContent, initialState);
  const { toast } = useToast();

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied to clipboard!',
      description: 'The suggested snippet has been copied.',
    });
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-headline font-bold text-foreground">
          Create Newsletter
        </h1>
        <p className="text-muted-foreground mt-1">
          Craft your next issue and engage your audience.
        </p>
      </header>
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Editor</CardTitle>
              <CardDescription>
                Write the title and content for your newsletter.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., The Future of Digital Identity"
                  className="text-lg"
                />
              </div>
              <form action={dispatch} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="content">Content</Label>
                  <Textarea
                    id="content"
                    name="currentContent"
                    placeholder="Start writing your amazing content here..."
                    className="min-h-[400px] text-base"
                  />
                </div>
                <CardFooter className="flex justify-between p-0 pt-4">
                  <SubmitButton />
                   <Button variant="default" size="lg">Publish & Send</Button>
                </CardFooter>
              </form>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-1">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle>AI Content Curator</CardTitle>
              <CardDescription>
                Get suggestions from your past newsletters to enrich your
                current issue.
              </CardDescription>
            </CardHeader>
            <CardContent className="min-h-[400px]">
              {state.suggestions ? (
                 <div className="space-y-4">
                  {state.suggestions.map((suggestion, index) => (
                    <div key={index} className="bg-secondary p-3 rounded-lg text-sm relative group">
                      <p className="text-secondary-foreground pr-8">{suggestion}</p>
                       <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => handleCopy(suggestion)}>
                          <Copy className="h-4 w-4" />
                       </Button>
                    </div>
                  ))}
                 </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-4">
                  <Wand2 className="h-8 w-8 mb-2" />
                  <p>
                    {state.message === "success" ? "Suggestions will appear here." : state.message || "Suggestions from your past work will appear here after you click 'Find Related Content'."}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
