'use server';

/**
 * @fileOverview An AI-powered content curator tool for writers.
 *
 * - contentCurator - A function that suggests relevant snippets from previous newsletters.
 * - ContentCuratorInput - The input type for the contentCurator function.
 * - ContentCuratorOutput - The return type for the contentCurator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContentCuratorInputSchema = z.object({
  currentNewsletterContent: z
    .string()
    .describe('The content of the current newsletter issue.'),
  pastNewsletterContent: z
    .string()
    .describe('The combined content of all past newsletter issues.'),
});
export type ContentCuratorInput = z.infer<typeof ContentCuratorInputSchema>;

const ContentCuratorOutputSchema = z.object({
  suggestedSnippets: z
    .array(z.string())
    .describe(
      'An array of relevant snippets from past newsletters to include in the current issue.'
    ),
});
export type ContentCuratorOutput = z.infer<typeof ContentCuratorOutputSchema>;

export async function contentCurator(input: ContentCuratorInput): Promise<ContentCuratorOutput> {
  return contentCuratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contentCuratorPrompt',
  input: {schema: ContentCuratorInputSchema},
  output: {schema: ContentCuratorOutputSchema},
  prompt: `You are an AI assistant helping a writer create their newsletter.

The writer is working on a new issue and wants to reference relevant snippets from their past newsletters.

Analyze the current newsletter content and the past newsletter content to identify the most relevant snippets from the past that the writer could include in the current issue.

Current Newsletter Content: {{{currentNewsletterContent}}}

Past Newsletter Content: {{{pastNewsletterContent}}}

Provide an array of suggested snippets that the writer can use to enhance their current newsletter issue. Focus on providing content that expands on topics, provides more context or is directly relevant to claims and arguments made in the current newsletter.

Output ONLY in JSON format.`,
});

const contentCuratorFlow = ai.defineFlow(
  {
    name: 'contentCuratorFlow',
    inputSchema: ContentCuratorInputSchema,
    outputSchema: ContentCuratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
