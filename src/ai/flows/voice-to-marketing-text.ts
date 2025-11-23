'use server';

/**
 * @fileOverview Converts voice input into marketing campaign text using AI.
 *
 * - convertVoiceToMarketingText - A function that handles the conversion process.
 * - ConvertVoiceToMarketingTextInput - The input type for the convertVoiceToMarketingText function.
 * - ConvertVoiceToMarketingTextOutput - The return type for the convertVoiceToMarketingText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConvertVoiceToMarketingTextInputSchema = z.object({
  voiceRecordingDataUri: z
    .string()
    .describe(
      "A voice recording, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  businessType: z.string().describe('The type of business, e.g., restaurant, salon, etc.'),
  seasonalContext: z.string().describe('The current season or upcoming holiday, e.g., summer, Christmas, etc.'),
});
export type ConvertVoiceToMarketingTextInput = z.infer<typeof ConvertVoiceToMarketingTextInputSchema>;

const ConvertVoiceToMarketingTextOutputSchema = z.object({
  marketingText: z.string().describe('The generated marketing campaign text.'),
});
export type ConvertVoiceToMarketingTextOutput = z.infer<typeof ConvertVoiceToMarketingTextOutputSchema>;

export async function convertVoiceToMarketingText(
  input: ConvertVoiceToMarketingTextInput
): Promise<ConvertVoiceToMarketingTextOutput> {
  return convertVoiceToMarketingTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'convertVoiceToMarketingTextPrompt',
  input: {schema: ConvertVoiceToMarketingTextInputSchema},
  output: {schema: ConvertVoiceToMarketingTextOutputSchema},
  prompt: `You are an AI marketing assistant for local businesses. Convert the following voice recording into compelling marketing campaign text, tailored to the business type and seasonal context.

Business Type: {{{businessType}}}
Seasonal Context: {{{seasonalContext}}}
Voice Recording: Transcribe the audio from {{media url=voiceRecordingDataUri}} and convert it to marketing text. Focus on creating an engaging message to attract customers.
`,
});

const convertVoiceToMarketingTextFlow = ai.defineFlow(
  {
    name: 'convertVoiceToMarketingTextFlow',
    inputSchema: ConvertVoiceToMarketingTextInputSchema,
    outputSchema: ConvertVoiceToMarketingTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
