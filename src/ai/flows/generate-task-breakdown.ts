'use server';

/**
 * @fileOverview Generates a breakdown of tasks for a given career milestone.
 *
 * - generateTaskBreakdown - A function that returns a list of sub-tasks for a milestone.
 * - GenerateTaskBreakdownInput - The input type for the generateTaskBreakdown function.
 * - GenerateTaskBreakdownOutput - The return type for the generateTaskBreakdown function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTaskBreakdownInputSchema = z.object({
  milestoneTitle: z.string().describe('The title of the career milestone to break down.'),
});
export type GenerateTaskBreakdownInput = z.infer<typeof GenerateTaskBreakdownInputSchema>;

const GenerateTaskBreakdownOutputSchema = z.object({
  tasks: z.array(z.object({
    task: z.string().describe('A small, actionable sub-task for the milestone.'),
  })).describe('A list of sub-tasks.'),
});
export type GenerateTaskBreakdownOutput = z.infer<typeof GenerateTaskBreakdownOutputSchema>;

export async function generateTaskBreakdown(input: GenerateTaskBreakdownInput): Promise<GenerateTaskBreakdownOutput> {
  return generateTaskBreakdownFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTaskBreakdownPrompt',
  input: {schema: GenerateTaskBreakdownInputSchema},
  output: {schema: GenerateTaskBreakdownOutputSchema},
  prompt: `You are an expert career advisor. Break down the following career milestone into 3-5 small, actionable sub-tasks.

  Milestone: '{{{milestoneTitle}}}'
  
  Your output MUST be a valid JSON object that strictly adheres to the provided output schema. Do not include any extra text or formatting.`,
});

const generateTaskBreakdownFlow = ai.defineFlow(
  {
    name: 'generateTaskBreakdownFlow',
    inputSchema: GenerateTaskBreakdownInputSchema,
    outputSchema: GenerateTaskBreakdownOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
