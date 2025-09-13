// Summarize relevant information from a knowledge base for a user query.

'use server';

/**
 * @fileOverview Summarizes relevant information from a knowledge base for a user query.
 *
 * - summarizeRelevantInformation - A function that summarizes relevant information from a knowledge base.
 * - SummarizeRelevantInformationInput - The input type for the summarizeRelevantInformation function.
 * - SummarizeRelevantInformationOutput - The return type for the summarizeRelevantInformation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const SummarizeRelevantInformationInputSchema = z.object({
  query: z.string().describe('The user query about a crop, pest, or farming practice.'),
  knowledgeBase: z
    .string()
    .describe('A knowledge base of agricultural information.'),
});
export type SummarizeRelevantInformationInput = z.infer<
  typeof SummarizeRelevantInformationInputSchema
>;

const SummarizeRelevantInformationOutputSchema = z.object({
  summary: z
    .string()
    .describe('A summary of the relevant information from the knowledge base.'),
});
export type SummarizeRelevantInformationOutput = z.infer<
  typeof SummarizeRelevantInformationOutputSchema
>;

export async function summarizeRelevantInformation(
  input: SummarizeRelevantInformationInput
): Promise<SummarizeRelevantInformationOutput> {
  return summarizeRelevantInformationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeRelevantInformationPrompt',
  input: {schema: SummarizeRelevantInformationInputSchema},
  output: {schema: SummarizeRelevantInformationOutputSchema},
  prompt: `You are an expert agricultural advisor.  Summarize the relevant
information from the following knowledge base in relation to the user's query.

User Query: {{{query}}}

Knowledge Base: {{{knowledgeBase}}}

Summary:`,
});

const summarizeRelevantInformationFlow = ai.defineFlow(
  {
    name: 'summarizeRelevantInformationFlow',
    inputSchema: SummarizeRelevantInformationInputSchema,
    outputSchema: SummarizeRelevantInformationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
