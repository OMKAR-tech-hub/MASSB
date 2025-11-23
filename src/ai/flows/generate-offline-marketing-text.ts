'use server';

/**
 * @fileOverview Generates text for offline marketing materials, ensuring it fits the selected format.
 * 
 * - generateOfflineMarketingText - A function that generates offline marketing text.
 * - GenerateOfflineMarketingTextInput - The input type for the generateOfflineMarketingText function.
 * - GenerateOfflineMarketingTextOutput - The return type for the generateOfflineMarketingText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateOfflineMarketingTextInputSchema = z.object({
  format:
    z.string()
      .describe('The format of the marketing material (e.g., flyer, poster, standee).'),
  businessType: z.string().describe('The type of business (e.g., restaurant, retail store).'),
  offerDetails: z.string().describe('Details about the offer or promotion.'),
  season: z.string().describe('The current season (e.g., summer, winter).'),
});
export type GenerateOfflineMarketingTextInput = z.infer<typeof GenerateOfflineMarketingTextInputSchema>;

const GenerateOfflineMarketingTextOutputSchema = z.object({
  marketingText:
    z.string()
      .describe('The generated marketing text that fits the specified format.'),
});
export type GenerateOfflineMarketingTextOutput = z.infer<typeof GenerateOfflineMarketingTextOutputSchema>;

const checkTextFitsFormat = ai.defineTool({
    name: 'checkTextFitsFormat',
    description: 'Checks if the given marketing text fits the specified format.',
    inputSchema: z.object({
      text: z.string().describe('The marketing text to check.'),
      format: z.string().describe('The format of the marketing material.'),
    }),
    outputSchema: z.boolean().describe('Whether the text fits the format.'),
  },
  async (input) => {
    // TODO: Implement the logic to check if the text fits the format. This is a placeholder.
    // Assuming a simple length check for demonstration purposes.
    const maxLength = input.format === 'flyer' ? 100 : input.format === 'poster' ? 200 : 150;
    return input.text.length <= maxLength;
  });

export async function generateOfflineMarketingText(
  input: GenerateOfflineMarketingTextInput
): Promise<GenerateOfflineMarketingTextOutput> {
  return generateOfflineMarketingTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateOfflineMarketingTextPrompt',
  input: {schema: GenerateOfflineMarketingTextInputSchema},
  output: {schema: GenerateOfflineMarketingTextOutputSchema},
  tools: [checkTextFitsFormat],
  prompt: `You are a marketing expert specializing in creating engaging text for offline marketing materials.

  Generate marketing text for a {{format}} for a {{businessType}} business during the {{season}} season.
  The offer details are: {{offerDetails}}.

  Ensure the generated text is concise and fits well within the constraints of the specified format.
  Before returning the text, use the 'checkTextFitsFormat' tool to verify that the generated text fits the {{format}} format.
  If the tool returns false, revise the text to fit within the format. Do not return text unless it fits the format.
  The text MUST be appropriate for offline marketing materials.

  Output the final marketing text.
  `,
});

const generateOfflineMarketingTextFlow = ai.defineFlow(
  {
    name: 'generateOfflineMarketingTextFlow',
    inputSchema: GenerateOfflineMarketingTextInputSchema,
    outputSchema: GenerateOfflineMarketingTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
