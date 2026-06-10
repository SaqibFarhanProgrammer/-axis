'use server';
/**
 * @fileOverview Provides AI-powered outfit suggestions based on user browsing history and current fashion trends.
 *
 * - personalizedOutfitSuggestions - A function that generates personalized outfit suggestions.
 * - PersonalizedOutfitSuggestionsInput - The input type for the personalizedOutfitSuggestions function.
 * - PersonalizedOutfitSuggestionsOutput - The return type for the personalizedOutfitSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedOutfitSuggestionsInputSchema = z.object({
  browsingHistory: z
    .array(z.string())
    .describe('A list of items or categories the user has recently viewed or interacted with.'),
  currentCollectionTrends: z
    .array(z.string())
    .describe('Key trends, styles, or popular items from the latest AXIS collections.'),
  preferences: z
    .array(z.string())
    .optional()
    .describe('Optional: User style preferences (e.g., casual, formal, minimalist, bold).'),
  occasion: z
    .string()
    .optional()
    .describe('Optional: The specific occasion for which the outfit is needed (e.g., work, weekend, evening, special event).'),
});

export type PersonalizedOutfitSuggestionsInput = z.infer<
  typeof PersonalizedOutfitSuggestionsInputSchema
>;

const PersonalizedOutfitSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(
      z.object({
        outfitName: z.string().describe('A descriptive name for the suggested outfit.'),
        description: z
          .string()
          .describe('A detailed description of the outfit, including why it suits the user and current trends.'),
        items: z
          .array(z.string())
          .describe('A list of product names or types that make up this outfit.'),
        styleKeywords: z
          .array(z.string())
          .describe('Keywords describing the overall style of the outfit (e.g., "minimalist", "elegant", "urban chic").'),
      })
    )
    .describe('An array of AI-powered outfit suggestions.'),
});

export type PersonalizedOutfitSuggestionsOutput = z.infer<
  typeof PersonalizedOutfitSuggestionsOutputSchema
>;

export async function personalizedOutfitSuggestions(
  input: PersonalizedOutfitSuggestionsInput
): Promise<PersonalizedOutfitSuggestionsOutput> {
  return personalizedOutfitSuggestionsFlow(input);
}

const personalizedOutfitSuggestionsPrompt = ai.definePrompt({
  name: 'personalizedOutfitSuggestionsPrompt',
  input: {schema: PersonalizedOutfitSuggestionsInputSchema},
  output: {schema: PersonalizedOutfitSuggestionsOutputSchema},
  prompt: `You are an expert personal stylist for AXIS, a modern luxury fashion brand inspired by Zara, COS, with a minimal black and white theme and clean typography. Your goal is to provide sophisticated and elegant outfit suggestions.

Based on the following information:

User Browsing History: {{{json browsingHistory}}}
Latest AXIS Collection Trends: {{{json currentCollectionTrends}}}

{{#if preferences}}User Style Preferences: {{{json preferences}}}{{/if}}
{{#if occasion}}Occasion: {{{occasion}}}{{/if}}

Generate 1-3 personalized outfit suggestions that align with the user's browsing history, the latest AXIS collection trends, and any specified preferences or occasion. Each suggestion should embody the AXIS aesthetic: minimalist, elegant, high-end, and professional.

For each outfit, provide:
- An "outfitName" (e.g., "Urban Commuter Elegance", "Evening Luxe Minimalism")
- A "description" explaining the outfit's concept, its suitability for the user/occasion, and how it incorporates AXIS style.
- A list of "items" (product names or types) that compose the outfit (e.g., "oversized linen blazer", "straight-leg trousers", "leather loafers").
- "styleKeywords" that summarize the outfit's aesthetic (e.g., "minimalist", "tailored", "chic").

Format your response as a JSON object with a 'suggestions' array.`,
});

const personalizedOutfitSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedOutfitSuggestionsFlow',
    inputSchema: PersonalizedOutfitSuggestionsInputSchema,
    outputSchema: PersonalizedOutfitSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await personalizedOutfitSuggestionsPrompt(input);
    if (!output) {
      throw new Error('Failed to generate outfit suggestions.');
    }
    return output;
  }
);
