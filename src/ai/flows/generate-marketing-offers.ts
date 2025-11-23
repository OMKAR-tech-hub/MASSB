'use server';

/**
 * @fileOverview AI-powered marketing offer generator tailored to business type and season.
 *
 * - generateMarketingOffer - Generates a marketing offer based on business type and season.
 * - GenerateMarketingOfferInput - The input type for the generateMarketingOffer function.
 * - GenerateMarketingOfferOutput - The return type for the generateMarketingOffer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMarketingOfferInputSchema = z.object({
  businessType: z.string().describe('The type of business (e.g., restaurant, retail store).'),
  season: z.string().describe('The current season (e.g., Summer, Winter, Fall, Spring).'),
});
export type GenerateMarketingOfferInput = z.infer<typeof GenerateMarketingOfferInputSchema>;

const GenerateMarketingOfferOutputSchema = z.object({
  offer: z.string().describe('A creative and engaging marketing offer or promotion.'),
});
export type GenerateMarketingOfferOutput = z.infer<typeof GenerateMarketingOfferOutputSchema>;

export async function generateMarketingOffer(input: GenerateMarketingOfferInput): Promise<GenerateMarketingOfferOutput> {
  return generateMarketingOfferFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMarketingOfferPrompt',
  input: {schema: GenerateMarketingOfferInputSchema},
  output: {schema: GenerateMarketingOfferOutputSchema},
  prompt: `You are a marketing expert specializing in creating engaging offers and promotions for small businesses.

  Generate a marketing offer tailored to the given business type and season.

  Business Type: {{{businessType}}}
  Season: {{{season}}}

  Offer:`,
});

const generateMarketingOfferFlow = ai.defineFlow(
  {
    name: 'generateMarketingOfferFlow',
    inputSchema: GenerateMarketingOfferInputSchema,
    outputSchema: GenerateMarketingOfferOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
