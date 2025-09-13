'use server';

/**
 * @fileOverview This file defines the personalized advice flow for farmers.
 *
 * - providePersonalizedAdvice - A function that provides tailored advice based on user query, crop type, region, and disease forecasts.
 * - ProvidePersonalizedAdviceInput - The input type for the providePersonalizedAdvice function.
 * - ProvidePersonalizedAdviceOutput - The return type for the providePersonalizedAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvidePersonalizedAdviceInputSchema = z.object({
  query: z.string().describe('The farmer\u2019s query related to crops, diseases, or farming practices.'),
  cropType: z.string().describe('The type of crop the farmer is growing.'),
  region: z.string().describe('The region where the farmer is located.'),
  diseaseForecasts: z.string().describe('The disease forecasts for the region.'),
});
export type ProvidePersonalizedAdviceInput = z.infer<typeof ProvidePersonalizedAdviceInputSchema>;

const ProvidePersonalizedAdviceOutputSchema = z.object({
  advice: z.string().describe('Personalized advice and recommendations for the farmer.'),
});
export type ProvidePersonalizedAdviceOutput = z.infer<typeof ProvidePersonalizedAdviceOutputSchema>;

export async function providePersonalizedAdvice(
  input: ProvidePersonalizedAdviceInput
): Promise<ProvidePersonalizedAdviceOutput> {
  return providePersonalizedAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'providePersonalizedAdvicePrompt',
  input: {schema: ProvidePersonalizedAdviceInputSchema},
  output: {schema: ProvidePersonalizedAdviceOutputSchema},
  prompt: `You are an expert agricultural advisor. A farmer will provide you with a query, their crop type, their region, and disease forecasts for their region.

  Based on this information, provide personalized advice and recommendations to the farmer.

  Query: {{{query}}}
  Crop Type: {{{cropType}}}
  Region: {{{region}}}
  Disease Forecasts: {{{diseaseForecasts}}}

  Provide clear, actionable advice that the farmer can use to improve their farming practices and yields.
`,
});

const providePersonalizedAdviceFlow = ai.defineFlow(
  {
    name: 'providePersonalizedAdviceFlow',
    inputSchema: ProvidePersonalizedAdviceInputSchema,
    outputSchema: ProvidePersonalizedAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
