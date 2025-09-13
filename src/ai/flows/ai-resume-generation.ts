'use server';

/**
 * @fileOverview An AI-powered resume builder.
 *
 * - generateResume - A function that generates a resume using AI.
 * - GenerateResumeInput - The input type for the generateResume function.
 * - GenerateResumeOutput - The return type for the generateResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateResumeInputSchema = z.object({
  name: z.string().describe('The full name of the user.'),
  email: z.string().email().describe('The email address of the user.'),
  phone: z.string().describe('The phone number of the user.'),
  linkedin: z.string().optional().describe('The LinkedIn profile URL of the user.'),
  github: z.string().optional().describe('The GitHub profile URL of the user.'),
  summary: z.string().describe('A brief summary or objective statement.'),
  experience: z
    .array(
      z.object({
        title: z.string().describe('The job title.'),
        company: z.string().describe('The company name.'),
        startDate: z.string().describe('The start date of the job (e.g., Jan 2020).'),
        endDate: z.string().optional().describe('The end date of the job (e.g., Dec 2022), or leave blank if current.'),
        description: z.string().describe('A description of the job responsibilities and achievements.'),
      })
    )
    .describe('A list of work experiences.'),
  education: z
    .array(
      z.object({
        institution: z.string().describe('The name of the educational institution.'),
        degree: z.string().describe('The degree earned.'),
        startDate: z.string().describe('The start date of the education (e.g., Sep 2016).'),
        endDate: z.string().describe('The end date of the education (e.g., May 2020).'),
      })
    )
    .describe('A list of educational experiences.'),
  skills: z.array(z.string()).describe('A list of skills.'),
  templateStyle: z.string().optional().describe('The style of the resume template (e.g., modern, classic).'),
});
export type GenerateResumeInput = z.infer<typeof GenerateResumeInputSchema>;

const GenerateResumeOutputSchema = z.object({
  resume: z.string().describe('The generated resume in text format.'),
});
export type GenerateResumeOutput = z.infer<typeof GenerateResumeOutputSchema>;

export async function generateResume(input: GenerateResumeInput): Promise<GenerateResumeOutput> {
  return generateResumeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateResumePrompt',
  input: {schema: GenerateResumeInputSchema},
  output: {schema: GenerateResumeOutputSchema},
  prompt: `You are a professional resume writer. Create a resume for the following person, using a {{{templateStyle}}} template if provided. 

  Name: {{{name}}}
  Email: {{{email}}}
  Phone: {{{phone}}}
  {{#if linkedin}}LinkedIn: {{{linkedin}}}{{/if}}
  {{#if github}}GitHub: {{{github}}}{{/if}}

  Summary: {{{summary}}}

  Experience:
  {{#each experience}}
  - Title: {{{title}}}
    Company: {{{company}}}
    Dates: {{{startDate}}} - {{{endDate}}}
    Description: {{{description}}}
  {{/each}}

  Education:
  {{#each education}}
  - Institution: {{{institution}}}
    Degree: {{{degree}}}
    Dates: {{{startDate}}} - {{{endDate}}}
  {{/each}}

  Skills: {{skills}}
  `,
});

const generateResumeFlow = ai.defineFlow(
  {
    name: 'generateResumeFlow',
    inputSchema: GenerateResumeInputSchema,
    outputSchema: GenerateResumeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
