'use server';
/**
 * @fileOverview Generates social media text messages.
 *
 * - generateSocialPostText - A function that generates text messages for social media.
 * - GenerateSocialPostTextInput - The input type for the generateSocialPostText function.
 * - GenerateSocialPostTextOutput - The return type for the generateSocialPostText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSocialPostTextInputSchema = z.object({
  details: z.string().describe('The details of the post.'),
  platform: z.string().describe('The social media platform (e.g., Groups, Channels).'),
});
export type GenerateSocialPostTextInput = z.infer<typeof GenerateSocialPostTextInputSchema>;

const GenerateSocialPostTextOutputSchema = z.object({
  messages: z.array(z.string()).describe('An array of generated text messages for the social media post.'),
});
export type GenerateSocialPostTextOutput = z.infer<typeof GenerateSocialPostTextOutputSchema>;

export async function generateSocialPostText(
  input: GenerateSocialPostTextInput
): Promise<GenerateSocialPostTextOutput> {
  return generateSocialPostTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSocialPostTextPrompt',
  input: {schema: GenerateSocialPostTextInputSchema},
  output: {schema: GenerateSocialPostTextOutputSchema},
  prompt: `You are a social media marketing expert. Generate 3 distinct, engaging, and platform-appropriate text messages for a local business to share in {{platform}}.

The post is about: {{{details}}}

The messages should be concise, include relevant emojis, and have a clear call-to-action where appropriate.
`,
});

const generateSocialPostTextFlow = ai.defineFlow(
  {
    name: 'generateSocialPostTextFlow',
    inputSchema: GenerateSocialPostTextInputSchema,
    outputSchema: GenerateSocialPostTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
