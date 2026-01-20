'use server';

import { contentCurator, ContentCuratorInput, ContentCuratorOutput } from '@/ai/flows/content-curator';
import { newsletters } from '@/lib/data';
import { z } from 'zod';

const FormSchema = z.object({
  currentContent: z.string().min(10, "Content must be at least 10 characters long."),
});

export async function getCuratedContent(
  prevState: {
    message: string;
    suggestions?: string[];
  },
  formData: FormData,
): Promise<{ message: string; suggestions?: string[] }> {
  const validatedFields = FormSchema.safeParse({
    currentContent: formData.get('currentContent'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid content. Please write more.',
    };
  }

  // In a real app, you'd fetch past newsletters for the logged-in writer.
  const pastNewsletterContent = newsletters
    .map((n) => n.content)
    .join('\n\n---\n\n');

  const input: ContentCuratorInput = {
    currentNewsletterContent: validatedFields.data.currentContent,
    pastNewsletterContent: pastNewsletterContent,
  };

  try {
    const result: ContentCuratorOutput = await contentCurator(input);
    if (result.suggestedSnippets && result.suggestedSnippets.length > 0) {
      return { message: 'success', suggestions: result.suggestedSnippets };
    }
    return { message: 'No relevant snippets found from past issues.' };
  } catch (error) {
    console.error(error);
    return { message: 'Error: Failed to get AI-powered suggestions.' };
  }
}
