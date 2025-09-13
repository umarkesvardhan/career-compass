'use server';

/**
 * @fileOverview Generates interview questions for a specified career field.
 *
 * - generateInterviewQuestions - A function that returns a list of common interview questions and success tips.
 * - GenerateInterviewQuestionsInput - The input type for the generateInterviewQuestions function.
 * - GenerateInterviewQuestionsOutput - The return type for the generateInterviewQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInterviewQuestionsInputSchema = z.object({
  careerField: z.string().describe('The career field to generate interview questions for.'),
});
export type GenerateInterviewQuestionsInput = z.infer<typeof GenerateInterviewQuestionsInputSchema>;

const GenerateInterviewQuestionsOutputSchema = z.object({
  questions: z.array(z.object({
    question: z.string().describe('A common interview question for the specified career field.'),
    tip: z.string().describe('A success tip for answering the question effectively.'),
  })).describe('A list of interview questions and tips.'),
});
export type GenerateInterviewQuestionsOutput = z.infer<typeof GenerateInterviewQuestionsOutputSchema>;

export async function generateInterviewQuestions(input: GenerateInterviewQuestionsInput): Promise<GenerateInterviewQuestionsOutput> {
  return generateInterviewQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInterviewQuestionsPrompt',
  input: {schema: GenerateInterviewQuestionsInputSchema},
  output: {schema: GenerateInterviewQuestionsOutputSchema},
  prompt: `You are an expert career coach. Generate a list of 10 common and insightful interview questions for a candidate applying for a role in the '{{{careerField}}}' field. 
  
  For each question, provide a concise but powerful "success tip" on how to best answer it. Focus on what interviewers are typically looking for with that question.
  
  Your output MUST be a valid JSON object that strictly adheres to the provided output schema. Do not include any extra text or formatting outside of the JSON structure.`,
});

const generateInterviewQuestionsFlow = ai.defineFlow(
  {
    name: 'generateInterviewQuestionsFlow',
    inputSchema: GenerateInterviewQuestionsInputSchema,
    outputSchema: GenerateInterviewQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
