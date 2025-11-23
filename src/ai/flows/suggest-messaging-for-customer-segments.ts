'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting marketing messages tailored to different customer segments (new, repeat, lost).
 *
 * - suggestMessaging - An async function that takes customer segments as input and returns suggested messaging ideas.
 * - CustomerSegmentsInput - The input type for the suggestMessaging function.
 * - MessagingSuggestionsOutput - The output type for the suggestMessaging function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CustomerSegmentsInputSchema = z.object({
  businessType: z.string().describe('The type of business (e.g., restaurant, retail store).'),
  newCustomerCount: z.number().describe('The number of new customers.'),
  repeatCustomerCount: z.number().describe('The number of repeat customers.'),
  lostCustomerCount: z.number().describe('The number of customers who have not made a purchase in a while.'),
});
export type CustomerSegmentsInput = z.infer<typeof CustomerSegmentsInputSchema>;

const MessagingSuggestionsOutputSchema = z.object({
  newCustomerMessages: z.array(z.string()).describe('Suggested marketing messages for new customers.'),
  repeatCustomerMessages: z.array(z.string()).describe('Suggested marketing messages for repeat customers.'),
  lostCustomerMessages: z.array(z.string()).describe('Suggested marketing messages for lost customers.'),
});
export type MessagingSuggestionsOutput = z.infer<typeof MessagingSuggestionsOutputSchema>;

export async function suggestMessaging(input: CustomerSegmentsInput): Promise<MessagingSuggestionsOutput> {
  return suggestMessagingFlow(input);
}

const suggestMessagingPrompt = ai.definePrompt({
  name: 'suggestMessagingPrompt',
  input: {schema: CustomerSegmentsInputSchema},
  output: {schema: MessagingSuggestionsOutputSchema},
  prompt: `You are a marketing expert specializing in customer segmentation. Given the following information about a business, suggest marketing messages tailored to new, repeat, and lost customer segments.

Business Type: {{{businessType}}}
New Customers: {{{newCustomerCount}}}
Repeat Customers: {{{repeatCustomerCount}}}
Lost Customers: {{{lostCustomerCount}}}

New Customer Messages (focused on introduction and initial offers):
{{#each newCustomerMessages}}
- {{{this}}}
{{/each}}

Repeat Customer Messages (focused on loyalty and exclusive deals):
{{#each repeatCustomerMessages}}
- {{{this}}}
{{/each}}

Lost Customer Messages (focused on re-engagement and win-back offers):
{{#each lostCustomerMessages}}
- {{{this}}}
{{/each}}`,
});

const suggestMessagingFlow = ai.defineFlow(
  {
    name: 'suggestMessagingFlow',
    inputSchema: CustomerSegmentsInputSchema,
    outputSchema: MessagingSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await suggestMessagingPrompt(input);
    return output!;
  }
);
