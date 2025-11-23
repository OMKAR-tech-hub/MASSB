'use server';

/**
 * @fileOverview Converts a stream of voice input into marketing campaign text using AI.
 *
 * - convertToMarketingCampaign - A function that handles the conversion process.
 * - ConvertToMarketingCampaignInput - The input type for the convertToMarketingCampaign function.
 * - ConvertToMarketingCampaignOutput - The return type for the convertToMarketingCampaign function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConvertToMarketingCampaignInputSchema = z.object({
  voiceRecordingDataUri: z
    .string()
    .describe(
      "A voice recording, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  businessType: z.string().describe('The type of business, e.g., restaurant, salon, etc.'),
  seasonalContext: z.string().describe('The current season or upcoming holiday, e.g., summer, Christmas, etc.'),
});
export type ConvertToMarketingCampaignInput = z.infer<typeof ConvertToMarketingCampaignInputSchema>;

const ConvertToMarketingCampaignOutputSchema = z.object({
  marketingText: z.string().describe('The generated marketing campaign text.'),
});
export type ConvertToMarketingCampaignOutput = z.infer<typeof ConvertToMarketingCampaignOutputSchema>;

export async function convertToMarketingCampaign(
  input: ConvertToMarketingCampaignInput
): Promise<ConvertToMarketingCampaignOutput> {
  return convertToMarketingCampaignFlow(input);
}

const prompt = ai.definePrompt({
  name: 'convertToMarketingCampaignPrompt',
  input: {schema: ConvertToMarketingCampaignInputSchema},
  output: {schema: ConvertToMarketingCampaignOutputSchema},
  prompt: `You are an AI marketing assistant for local businesses. Convert the following voice recording into compelling marketing campaign text, tailored to the business type and seasonal context.\n\nBusiness Type: {{{businessType}}}\nSeasonal Context: {{{seasonalContext}}}\nVoice Recording: Transcribe the audio from {{media url=voiceRecordingDataUri}} and convert it to marketing text. Focus on creating an engaging message to attract customers.\n`,
});

const convertToMarketingCampaignFlow = ai.defineFlow(
  {
    name: 'convertToMarketingCampaignFlow',
    inputSchema: ConvertToMarketingCampaignInputSchema,
    outputSchema: ConvertToMarketingCampaignOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
