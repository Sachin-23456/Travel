'use server';

import { z } from 'zod';
import {
  recommendDestinations,
  RecommendDestinationsOutput,
} from '@/ai/flows/recommend-destinations';
import {
  generateItineraryIdeas,
  GenerateItineraryIdeasOutput,
} from '@/ai/flows/generate-itinerary-ideas';

const recommendationSchema = z.object({
  preferences: z.string().min(10, 'Please describe your preferences in more detail.'),
});

const itinerarySchema = z.object({
  destination: z.string().min(2, 'Please enter a valid destination.'),
  duration: z.coerce.number().min(1, 'Duration must be at least 1 day.').max(30, 'Duration cannot exceed 30 days.'),
});

type RecommendationState = {
  data: RecommendDestinationsOutput | null;
  error: string | null;
};

export async function getRecommendations(
  prevState: RecommendationState,
  formData: FormData
): Promise<RecommendationState> {
  const validatedFields = recommendationSchema.safeParse({
    preferences: formData.get('preferences'),
  });

  if (!validatedFields.success) {
    return {
      data: null,
      error: validatedFields.error.flatten().fieldErrors.preferences?.[0] || 'Invalid input.',
    };
  }

  try {
    const result = await recommendDestinations({ preferences: validatedFields.data.preferences });
    return { data: result, error: null };
  } catch (e) {
    return { data: null, error: 'Failed to get recommendations. Please try again.' };
  }
}

type ItineraryState = {
  data: GenerateItineraryIdeasOutput | null;
  error: string | null;
};

export async function getItinerary(
  prevState: ItineraryState,
  formData: FormData
): Promise<ItineraryState> {
  const validatedFields = itinerarySchema.safeParse({
    destination: formData.get('destination'),
    duration: formData.get('duration'),
  });

  if (!validatedFields.success) {
    const errors = validatedFields.error.flatten().fieldErrors;
    return {
      data: null,
      error: errors.destination?.[0] || errors.duration?.[0] || 'Invalid input.',
    };
  }
  
  try {
    const result = await generateItineraryIdeas({ 
      destination: validatedFields.data.destination, 
      duration: validatedFields.data.duration 
    });
    return { data: result, error: null };
  } catch (e) {
    return { data: null, error: 'Failed to generate itinerary. Please try again.' };
  }
}
