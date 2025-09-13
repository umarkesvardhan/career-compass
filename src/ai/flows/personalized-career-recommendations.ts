// src/ai/flows/personalized-career-recommendations.ts
'use server';

/**
 * @fileOverview Provides personalized career recommendations based on user inputs.
 *
 * - personalizedCareerRecommendations - A function that accepts user hobbies, interests, and skills and returns tailored career suggestions.
 * - PersonalizedCareerRecommendationsInput - The input type for the personalizedCareerRecommendations function.
 * - PersonalizedCareerRecommendationsOutput - The return type for the personalizedCareerRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedCareerRecommendationsInputSchema = z.object({
  hobbies: z
    .string()
    .describe('User hobbies, provided as a comma-separated string.'),
  interests: z
    .string()
    .describe('User interests, provided as a comma-separated string.'),
  skills: z.string().describe('User skills, provided as a comma-separated string.'),
});
export type PersonalizedCareerRecommendationsInput = z.infer<
  typeof PersonalizedCareerRecommendationsInputSchema
>;

const PersonalizedCareerRecommendationsOutputSchema = z.object({
  careerRecommendations: z
    .array(z.string())
    .describe('A list of personalized career recommendations.'),
  reasoning: z
    .string()
    .describe('Explanation of why these careers were recommended.'),
});
export type PersonalizedCareerRecommendationsOutput = z.infer<
  typeof PersonalizedCareerRecommendationsOutputSchema
>;

export async function personalizedCareerRecommendations(
  input: PersonalizedCareerRecommendationsInput
): Promise<PersonalizedCareerRecommendationsOutput> {
  return personalizedCareerRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedCareerRecommendationsPrompt',
  input: {schema: PersonalizedCareerRecommendationsInputSchema},
  output: {schema: PersonalizedCareerRecommendationsOutputSchema},
  prompt: `Given the following hobbies, interests, and skills of a user, recommend a list of potential career paths that align with their attributes. Also, explain why these careers are a good fit.

Hobbies: {{{hobbies}}}
Interests: {{{interests}}}
Skills: {{{skills}}}

Provide the career recommendations as a list and explain your reasoning.`,
});

const personalizedCareerRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedCareerRecommendationsFlow',
    inputSchema: PersonalizedCareerRecommendationsInputSchema,
    outputSchema: PersonalizedCareerRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
