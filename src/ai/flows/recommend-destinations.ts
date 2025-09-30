'use server';

/**
 * @fileOverview An AI agent that recommends travel destinations and activities based on user preferences.
 *
 * - recommendDestinations - A function that handles the destination recommendation process.
 * - RecommendDestinationsInput - The input type for the recommendDestinations function.
 * - RecommendDestinationsOutput - The return type for the recommendDestinations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendDestinationsInputSchema = z.object({
  preferences: z
    .string()
    .describe('A description of the user preferences for travel destinations and activities.'),
});
export type RecommendDestinationsInput = z.infer<typeof RecommendDestinationsInputSchema>;

const RecommendDestinationsOutputSchema = z.object({
  destinations: z
    .array(z.string())
    .describe('A list of recommended travel destinations based on the user preferences.'),
  activities: z
    .array(z.string())
    .describe('A list of recommended activities for the travel destinations.'),
});
export type RecommendDestinationsOutput = z.infer<typeof RecommendDestinationsOutputSchema>;

export async function recommendDestinations(
  input: RecommendDestinationsInput
): Promise<RecommendDestinationsOutput> {
  return recommendDestinationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendDestinationsPrompt',
  input: {schema: RecommendDestinationsInputSchema},
  output: {schema: RecommendDestinationsOutputSchema},
  prompt: `You are a travel expert. Recommend travel destinations and activities based on the user preferences.

User Preferences: {{{preferences}}}

Destinations: A list of travel destinations based on the user preferences.
Activities: A list of activities for the travel destinations.`,
});

const recommendDestinationsFlow = ai.defineFlow(
  {
    name: 'recommendDestinationsFlow',
    inputSchema: RecommendDestinationsInputSchema,
    outputSchema: RecommendDestinationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
