'use server';

/**
 * @fileOverview Generates automatic replies for customer inquiries.
 *
 * - generateAutoReply - Generates an auto-reply message.
 * - GenerateAutoReplyInput - The input type for the generateAutoReply function.
 * - GenerateAutoReplyOutput - The return type for the generateAutoReply function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAutoReplyInputSchema = z.object({
  businessType: z.string().describe('The type of business (e.g., restaurant, retail store).'),
  queryContext: z.string().describe('The context of the customer query (e.g., "hours of operation", "out of office").'),
});
export type GenerateAutoReplyInput = z.infer<typeof GenerateAutoReplyInputSchema>;

const GenerateAutoReplyOutputSchema = z.object({
  replyMessage: z.string().describe('A polite and helpful auto-reply message.'),
});
export type GenerateAutoReplyOutput = z.infer<typeof GenerateAutoReplyOutputSchema>;

export async function generateAutoReply(input: GenerateAutoReplyInput): Promise<GenerateAutoReplyOutput> {
  return generateAutoReplyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAutoReplyPrompt',
  input: {schema: GenerateAutoReplyInputSchema},
  output: {schema: GenerateAutoReplyOutputSchema},
  prompt: `You are an expert in customer service for small businesses.

  Generate a polite and helpful auto-reply message for a {{businessType}} based on the following query context.

  Query Context: {{{queryContext}}}

  The reply should be professional, friendly, and address the context of the query.
  `,
});

const generateAutoReplyFlow = ai.defineFlow(
  {
    name: 'generateAutoReplyFlow',
    inputSchema: GenerateAutoReplyInputSchema,
    outputSchema: GenerateAutoReplyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
