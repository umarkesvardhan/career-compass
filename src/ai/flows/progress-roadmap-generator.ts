'use server';

/**
 * @fileOverview Generates a dynamic progress roadmap for a specified career field.
 *
 * - generateProgressRoadmap - A function that returns a list of milestones for a career path.
 * - GenerateProgressRoadmapInput - The input type for the generateProgressRoadmap function.
 * - GenerateProgressRoadmapOutput - The return type for the generateProgressRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProgressRoadmapInputSchema = z.object({
  careerField: z.string().describe('The career field to generate a roadmap for.'),
});
export type GenerateProgressRoadmapInput = z.infer<typeof GenerateProgressRoadmapInputSchema>;

const GenerateProgressRoadmapOutputSchema = z.object({
  roadmap: z.array(z.object({
    id: z.string().describe('A unique identifier for the milestone.'),
    title: z.string().describe('The title of the milestone.'),
    category: z.string().describe('The category of the milestone (e.g., Education, Skills, Projects).'),
  })).describe('A list of milestones for the career roadmap.'),
});
export type GenerateProgressRoadmapOutput = z.infer<typeof GenerateProgressRoadmapOutputSchema>;

export async function generateProgressRoadmap(input: GenerateProgressRoadmapInput): Promise<GenerateProgressRoadmapOutput> {
  return generateProgressRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProgressRoadmapPrompt',
  input: {schema: GenerateProgressRoadmapInputSchema},
  output: {schema: GenerateProgressRoadmapOutputSchema},
  prompt: `You are an expert career advisor. Generate a comprehensive progress roadmap for someone starting in the '{{{careerField}}}' field. 

  Create a list of 5-7 actionable milestones. Each milestone should have a unique ID, a clear title, and belong to one of the following categories: Education, Skills, Projects, Networking, or Job Application.`,
});

const generateProgressRoadmapFlow = ai.defineFlow(
  {
    name: 'generateProgressRoadmapFlow',
    inputSchema: GenerateProgressRoadmapInputSchema,
    outputSchema: GenerateProgressRoadmapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
