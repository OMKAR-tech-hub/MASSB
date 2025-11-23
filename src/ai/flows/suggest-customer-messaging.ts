'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting marketing messages tailored to different customer segments (new, repeat, lost).
 *
 * - suggestCustomerMessaging - An async function that takes customer segments as input and returns suggested messaging ideas.
 * - CustomerSegmentsInput - The input type for the suggestCustomerMessaging function.
 * - MessagingSuggestionsOutput - The output type for the suggestCustomerMessaging function.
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

export async function suggestCustomerMessaging(input: CustomerSegmentsInput): Promise<MessagingSuggestionsOutput> {
  return suggestCustomerMessagingFlow(input);
}

const suggestMessagingPrompt = ai.definePrompt({
  name: 'suggestCustomerMessagingPrompt',
  input: {schema: CustomerSegmentsInputSchema},
  output: {schema: MessagingSuggestionsOutputSchema},
  prompt: `You are a marketing expert specializing in customer segmentation. Given the following information about a business, suggest marketing messages tailored to new, repeat, and lost customer segments.

Business Type: {{{businessType}}}
New Customers: {{{newCustomerCount}}}
Repeat Customers: {{{repeatCustomerCount}}}
Lost Customers: {{{lostCustomerCount}}}

New Customer Messages (focused on introduction and initial offers):\n{{
  "newCustomerMessages": [
    "Welcome to our business! Enjoy 10% off your first purchase.",
    "New Customer Exclusive: Try our service for free this month!",
    "Join our community and stay updated on our exclusive offers!"
  ]
}}

Repeat Customer Messages (focused on loyalty and exclusive deals):\n{{
  "repeatCustomerMessages": [
    "Thank you for being a loyal customer! Here's a special discount just for you.",
    "Exclusive Deal: As a valued customer, enjoy early access to our new products!",
    "We appreciate your business! Get a free gift with your next purchase."
  ]
}}

Lost Customer Messages (focused on re-engagement and win-back offers):\n{{
  "lostCustomerMessages": [
    "We miss you! Come back and receive a special discount on your next visit.",
    "We want you back! Enjoy a complimentary upgrade on your next service.",
    "It's been a while! Here's an exclusive offer to welcome you back."
  ]
}}`,
});

const suggestCustomerMessagingFlow = ai.defineFlow(
  {
    name: 'suggestCustomerMessagingFlow',
    inputSchema: CustomerSegmentsInputSchema,
    outputSchema: MessagingSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await suggestMessagingPrompt(input);
    return output!;
  }
);
