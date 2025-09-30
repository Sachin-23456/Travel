// src/ai/flows/generate-itinerary-ideas.ts
'use server';

/**
 * @fileOverview Generates itinerary ideas for a given destination and duration.
 *
 * - generateItineraryIdeas - A function that generates itinerary ideas.
 * - GenerateItineraryIdeasInput - The input type for the generateItineraryIdeas function.
 * - GenerateItineraryIdeasOutput - The return type for the generateItineraryIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateItineraryIdeasInputSchema = z.object({
  destination: z.string().describe('The destination for the itinerary.'),
  duration: z.number().describe('The duration of the trip in days.'),
});

export type GenerateItineraryIdeasInput = z.infer<
  typeof GenerateItineraryIdeasInputSchema
>;

const GenerateItineraryIdeasOutputSchema = z.object({
  itineraryIdeas: z
    .string()
    .describe('A list of itinerary ideas for the destination.'),
});

export type GenerateItineraryIdeasOutput = z.infer<
  typeof GenerateItineraryIdeasOutputSchema
>;

export async function generateItineraryIdeas(
  input: GenerateItineraryIdeasInput
): Promise<GenerateItineraryIdeasOutput> {
  return generateItineraryIdeasFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateItineraryIdeasPrompt',
  input: {schema: GenerateItineraryIdeasInputSchema},
  output: {schema: GenerateItineraryIdeasOutputSchema},
  prompt: `You are a travel expert. Generate a list of itinerary ideas for the destination of {{{destination}}} for a trip of {{{duration}}} days. Return the result as a single paragraph.`,
});

const generateItineraryIdeasFlow = ai.defineFlow(
  {
    name: 'generateItineraryIdeasFlow',
    inputSchema: GenerateItineraryIdeasInputSchema,
    outputSchema: GenerateItineraryIdeasOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
