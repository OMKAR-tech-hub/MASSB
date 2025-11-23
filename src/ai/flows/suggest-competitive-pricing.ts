'use server';

/**
 * @fileOverview AI-powered competitive pricing suggestion flow.
 *
 * - suggestCompetitivePricing - A function that suggests competitive pricing strategies.
 * - CompetitivePricingInput - The input type for the suggestCompetitivePricing function.
 * - CompetitivePricingOutput - The return type for the suggestCompetitivePricing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CompetitivePricingInputSchema = z.object({
  businessType: z
    .string()
    .describe('The type of business, e.g., restaurant, retail, service.'),
  productOrService: z
    .string()
    .describe('The specific product or service being priced.'),
  localMarketConditions: z
    .string()
    .describe('Description of the current local market conditions.'),
  currentPrice: z
    .number()
    .describe('The current price of the product or service.'),
  desiredProfitMargin: z
    .number()
    .describe('The desired profit margin percentage.'),
});

export type CompetitivePricingInput = z.infer<typeof CompetitivePricingInputSchema>;

const CompetitivePricingOutputSchema = z.object({
  suggestedPrice: z
    .number()
    .describe('The AI-suggested price for the product or service.'),
  reasoning: z.string().describe('The AI’s reasoning for the suggested price.'),
});

export type CompetitivePricingOutput = z.infer<typeof CompetitivePricingOutputSchema>;

export async function suggestCompetitivePricing(
  input: CompetitivePricingInput
): Promise<CompetitivePricingOutput> {
  return suggestCompetitivePricingFlow(input);
}

const pricingPrompt = ai.definePrompt({
  name: 'pricingPrompt',
  input: {schema: CompetitivePricingInputSchema},
  output: {schema: CompetitivePricingOutputSchema},
  prompt: `You are an AI pricing strategist for small businesses.

  Based on the following information, suggest a competitive price for the product or service.

  Business Type: {{{businessType}}}
  Product/Service: {{{productOrService}}}
  Local Market Conditions: {{{localMarketConditions}}}
  Current Price: {{{currentPrice}}}
  Desired Profit Margin: {{{desiredProfitMargin}}}%

  Consider local competitor pricing, market trends, and the business's desired profit margin.
  Provide a suggested price and a brief explanation of your reasoning.
  `,
});

const suggestCompetitivePricingFlow = ai.defineFlow(
  {
    name: 'suggestCompetitivePricingFlow',
    inputSchema: CompetitivePricingInputSchema,
    outputSchema: CompetitivePricingOutputSchema,
  },
  async input => {
    const {output} = await pricingPrompt(input);
    return output!;
  }
);
