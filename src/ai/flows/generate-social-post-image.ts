'use server';
/**
 * @fileOverview Generates a social media poster image.
 *
 * - generateSocialPostImage - A function that generates an image for a social media post.
 * - GenerateSocialPostImageInput - The input type for the generateSocialPostImage function.
 * - GenerateSocialPostImageOutput - The return type for the generateSocialPostImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSocialPostImageInputSchema = z.object({
  details: z.string().describe('The details of the post to be visualized.'),
});
export type GenerateSocialPostImageInput = z.infer<typeof GenerateSocialPostImageInputSchema>;

const GenerateSocialPostImageOutputSchema = z.object({
  imageUrl: z.string().describe('The data URI of the generated image.'),
});
export type GenerateSocialPostImageOutput = z.infer<typeof GenerateSocialPostImageOutputSchema>;

export async function generateSocialPostImage(
  input: GenerateSocialPostImageInput
): Promise<GenerateSocialPostImageOutput> {
  return generateSocialPostImageFlow(input);
}

const generateSocialPostImageFlow = ai.defineFlow(
  {
    name: 'generateSocialPostImageFlow',
    inputSchema: GenerateSocialPostImageInputSchema,
    outputSchema: GenerateSocialPostImageOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate a visually appealing social media poster for a local business. The poster should be vibrant, modern, and eye-catching. Incorporate the following details into the design: ${input.details}`,
      config: {
        aspectRatio: '1:1', // Square image for social media
      },
    });

    if (!media.url) {
      throw new Error('Image generation failed.');
    }

    return {
      imageUrl: media.url,
    };
  }
);
