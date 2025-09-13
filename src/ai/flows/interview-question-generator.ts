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

const questionSchema = z.object({
  question: z.string().describe('A common interview question for the specified career field.'),
  tip: z.string().describe('A success tip for answering the question effectively.'),
});

const GenerateInterviewQuestionsOutputSchema = z.object({
  questions: z.array(questionSchema).describe('A list of interview questions and tips.'),
});
export type GenerateInterviewQuestionsOutput = z.infer<typeof GenerateInterviewQuestionsOutputSchema>;

export async function generateInterviewQuestions(input: GenerateInterviewQuestionsInput): Promise<GenerateInterviewQuestionsOutput> {
  const result = await generateInterviewQuestionsFlow(input);
  try {
    const parsed = JSON.parse(result);
    // Let's validate the parsed object against our schema to be safe
    return GenerateInterviewQuestionsOutputSchema.parse(parsed);
  } catch (e) {
    console.error("Failed to parse AI response for interview questions", e);
    throw new Error("Failed to generate valid interview questions.");
  }
}

const prompt = ai.definePrompt({
  name: 'generateInterviewQuestionsPrompt',
  input: {schema: GenerateInterviewQuestionsInputSchema},
  prompt: `You are an expert career coach. Generate a list of 10 common and insightful interview questions for a candidate applying for a role in the '{{{careerField}}}' field. 
  
  For each question, provide a concise but powerful "success tip" on how to best answer it. Focus on what interviewers are typically looking for with that question.
  
  Your output MUST be a valid JSON object that strictly adheres to the following structure: 
  {
    "questions": [
      {
        "question": "The interview question text",
        "tip": "The success tip text"
      }
    ]
  }
  Do not include any extra text, formatting, or markdown like \`\`\`json. The response should be only the JSON object.`,
});

const generateInterviewQuestionsFlow = ai.defineFlow(
  {
    name: 'generateInterviewQuestionsFlow',
    inputSchema: GenerateInterviewQuestionsInputSchema,
    outputSchema: z.string(),
  },
  async input => {
    const response = await prompt(input);
    return response.text;
  }
);
