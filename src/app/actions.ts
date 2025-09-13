'use server';

import { generateResume, type GenerateResumeInput } from '@/ai/flows/ai-resume-generation';
import {
  generateInterviewQuestions,
  type GenerateInterviewQuestionsInput,
} from '@/ai/flows/interview-question-generator';
import {
  personalizedCareerRecommendations,
  type PersonalizedCareerRecommendationsInput,
} from '@/ai/flows/personalized-career-recommendations';
import {
    generateProgressRoadmap,
    type GenerateProgressRoadmapInput
} from '@/ai/flows/progress-roadmap-generator';
import {
    generateTaskBreakdown,
    type GenerateTaskBreakdownInput
} from '@/ai/flows/generate-task-breakdown';
import { z } from 'zod';

const resumeInputSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(1, 'Phone number is required'),
  linkedin: z.string().url().optional().or(z.literal('')),
  github: z.string().url().optional().or(z.literal('')),
  summary: z.string().min(1, 'Summary is required'),
  experience: z.array(z.object({
    title: z.string().min(1, 'Title is required'),
    company: z.string().min(1, 'Company is required'),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().optional(),
    description: z.string().min(1, 'Description is required'),
  })).min(1, 'At least one work experience is required'),
  education: z.array(z.object({
    institution: z.string().min(1, 'Institution is required'),
    degree: z.string().min(1, 'Degree is required'),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().min(1, 'End date is required'),
  })).min(1, 'At least one education entry is required'),
  skills: z.array(z.object({
    value: z.string().min(1, 'Skill cannot be empty')
  })).min(1, 'At least one skill is required'),
});

const recommendationsInputSchema = z.object({
  hobbies: z.string().min(1, 'Hobbies are required'),
  interests: z.string().min(1, 'Interests are required'),
  skills: z.string().min(1, 'Skills are required'),
});

const interviewQuestionsInputSchema = z.object({
  careerField: z.string().min(1, 'Career field is required'),
});

const progressRoadmapInputSchema = z.object({
    careerField: z.string().min(1, 'Career field is required'),
});

const taskBreakdownInputSchema = z.object({
    milestoneTitle: z.string().min(1, 'Milestone title is required'),
});


export async function handleGenerateResume(values: unknown) {
  const parsed = resumeInputSchema.safeParse(values);
  if (!parsed.success) {
    return { error: 'Invalid input.' };
  }

  try {
    const input: GenerateResumeInput = {
      ...parsed.data,
      skills: parsed.data.skills.map(s => s.value),
    };
    const result = await generateResume(input);
    return { success: true, data: result };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to generate resume. Please try again.' };
  }
}

export async function handleGetRecommendations(values: unknown) {
  const parsed = recommendationsInputSchema.safeParse(values);
  if (!parsed.success) {
    return { error: 'Invalid input.' };
  }
  
  try {
    const input: PersonalizedCareerRecommendationsInput = parsed.data;
    const result = await personalizedCareerRecommendations(input);
    return { success: true, data: result };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to get recommendations. Please try again.' };
  }
}

export async function handleGenerateInterviewQuestions(values: unknown) {
    const parsed = interviewQuestionsInputSchema.safeParse(values);
    if (!parsed.success) {
        return { error: 'Invalid input.' };
    }

    try {
        const input: GenerateInterviewQuestionsInput = parsed.data;
        const result = await generateInterviewQuestions(input);
        return { success: true, data: result };
    } catch (e) {
        console.error(e);
        return { error: 'Failed to generate questions. Please try again.' };
    }
}

export async function handleGenerateProgressRoadmap(values: unknown) {
    const parsed = progressRoadmapInputSchema.safeParse(values);
    if (!parsed.success) {
        return { error: 'Invalid input.' };
    }

    try {
        const input: GenerateProgressRoadmapInput = parsed.data;
        const result = await generateProgressRoadmap(input);
        return { success: true, data: result };
    } catch (e) {
        console.error(e);
        return { error: 'Failed to generate roadmap. Please try again.' };
    }
}

export async function handleGenerateTaskBreakdown(values: unknown) {
    const parsed = taskBreakdownInputSchema.safeParse(values);
    if (!parsed.success) {
        return { error: 'Invalid input.' };
    }

    try {
        const input: GenerateTaskBreakdownInput = parsed.data;
        const result = await generateTaskBreakdown(input);
        return { success: true, data: result };
    } catch (e) {
        console.error(e);
        return { error: 'Failed to generate task breakdown. Please try again.' };
    }
}
