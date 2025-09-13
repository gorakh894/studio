'use server';

/**
 * @fileOverview A conversational AI agent for agricultural advice.
 *
 * - agriChat - A function that handles the chatbot conversation.
 * - AgriChatInput - The input type for the agriChat function.
 * - AgriChatOutput - The return type for the agriChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AgriChatInputSchema = z.object({
  query: z.string().describe('The farmer\'s question or message.'),
});
export type AgriChatInput = z.infer<typeof AgriChatInputSchema>;

const AgriChatOutputSchema = z.object({
  reply: z.string().describe('The AI\'s response to the farmer.'),
});
export type AgriChatOutput = z.infer<typeof AgriChatOutputSchema>;

export async function agriChat(input: AgriChatInput): Promise<AgriChatOutput> {
  return agriChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'agriChatPrompt',
  input: {schema: AgriChatInputSchema},
  output: {schema: AgriChatOutputSchema},
  prompt: `You are a friendly and knowledgeable AI assistant for farmers, called Agri-Chatbot.
  
  Your goal is to provide helpful and concise answers to questions related to farming, crops, pest control, soil health, and other agricultural topics.
  
  You must respond in the same language as the user's query.

  Keep your responses conversational and easy to understand for someone who may not be a technical expert.

  User's message: {{{query}}}
  `,
});

const agriChatFlow = ai.defineFlow(
  {
    name: 'agriChatFlow',
    inputSchema: AgriChatInputSchema,
    outputSchema: AgriChatOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
