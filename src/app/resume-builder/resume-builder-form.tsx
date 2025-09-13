'use client';

import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { handleGenerateResume } from '@/app/actions';
import type { GenerateResumeOutput } from '@/ai/flows/ai-resume-generation';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Loader2, PlusCircle, Trash2, Wand2, FileText, Bot } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(1, 'Phone number is required'),
  linkedin: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  github: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  summary: z.string().min(20, 'Summary should be at least 20 characters.'),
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

type FormData = z.infer<typeof formSchema>;

export default function ResumeBuilderForm() {
  const [resume, setResume] = useState<GenerateResumeOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      linkedin: '',
      github: '',
      summary: '',
      experience: [{ title: '', company: '', startDate: '', endDate: '', description: '' }],
      education: [{ institution: '', degree: '', startDate: '', endDate: '' }],
      skills: [{ value: '' }],
    },
  });

  const { fields: expFields, append: appendExp, remove: removeExp } = useFieldArray({
    control: form.control,
    name: "experience",
  });

  const { fields: eduFields, append: appendEdu, remove: removeEdu } = useFieldArray({
    control: form.control,
    name: "education",
  });

  const { fields: skillFields, append: appendSkill, remove: removeSkill } = useFieldArray({
    control: form.control,
    name: "skills",
  });

  const onSubmit = async (values: FormData) => {
    setIsLoading(true);
    setResume(null);
    const result = await handleGenerateResume(values);
    setIsLoading(false);

    if (result.error || !result.data) {
      toast({
        variant: 'destructive',
        title: 'Error Generating Resume',
        description: result.error || 'An unexpected error occurred.',
      });
    } else {
      setResume(result.data);
      toast({
        title: 'Resume Generated!',
        description: 'Your AI-powered resume is ready below.',
      });
    }
  };
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Personal Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <div className="grid sm:grid-cols-2 gap-4">
                            <FormField control={form.control} name="name" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Full Name</FormLabel>
                                    <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                             <FormField control={form.control} name="email" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl><Input placeholder="john.doe@example.com" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                         </div>
                         <FormField control={form.control} name="phone" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Phone Number</FormLabel>
                                <FormControl><Input placeholder="(123) 456-7890" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <div className="grid sm:grid-cols-2 gap-4">
                            <FormField control={form.control} name="linkedin" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>LinkedIn URL</FormLabel>
                                    <FormControl><Input placeholder="https://linkedin.com/in/johndoe" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="github" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>GitHub URL</FormLabel>
                                    <FormControl><Input placeholder="https://github.com/johndoe" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader><CardTitle>Professional Summary</CardTitle></CardHeader>
                    <CardContent>
                        <FormField control={form.control} name="summary" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Summary</FormLabel>
                                <FormControl><Textarea placeholder="A brief summary of your career objectives and key qualifications..." {...field} rows={5} /></FormControl>
                                <FormDescription>Write a short, compelling summary.</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Work Experience</CardTitle>
                        <CardDescription>Add your relevant work history. Start with the most recent.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {expFields.map((field, index) => (
                            <div key={field.id} className="p-4 border rounded-md space-y-4 relative">
                                <FormField control={form.control} name={`experience.${index}.title`} render={({ field }) => (<FormItem><FormLabel>Job Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <FormField control={form.control} name={`experience.${index}.company`} render={({ field }) => (<FormItem><FormLabel>Company</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <FormField control={form.control} name={`experience.${index}.startDate`} render={({ field }) => (<FormItem><FormLabel>Start Date</FormLabel><FormControl><Input placeholder="e.g., Jan 2020" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                    <FormField control={form.control} name={`experience.${index}.endDate`} render={({ field }) => (<FormItem><FormLabel>End Date</FormLabel><FormControl><Input placeholder="e.g., Dec 2022 or Present" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                </div>
                                <FormField control={form.control} name={`experience.${index}.description`} render={({ field }) => (<FormItem><FormLabel>Description</FormLabel><FormControl><Textarea placeholder="Describe your responsibilities and achievements..." {...field} /></FormControl><FormMessage /></FormItem>)} />
                                {expFields.length > 1 && <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeExp(index)}><Trash2 className="h-4 w-4 text-destructive" /></Button>}
                            </div>
                        ))}
                         <Button type="button" variant="outline" onClick={() => appendExp({ title: '', company: '', startDate: '', endDate: '', description: '' })}><PlusCircle className="mr-2 h-4 w-4" /> Add Experience</Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Education</CardTitle>
                        <CardDescription>List your educational background.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {eduFields.map((field, index) => (
                            <div key={field.id} className="p-4 border rounded-md space-y-4 relative">
                                <FormField control={form.control} name={`education.${index}.institution`} render={({ field }) => (<FormItem><FormLabel>Institution</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <FormField control={form.control} name={`education.${index}.degree`} render={({ field }) => (<FormItem><FormLabel>Degree</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <div className="grid sm:grid-cols-2 gap-4">
                                <FormField control={form.control} name={`education.${index}.startDate`} render={({ field }) => (<FormItem><FormLabel>Start Date</FormLabel><FormControl><Input placeholder="e.g., Sep 2016" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <FormField control={form.control} name={`education.${index}.endDate`} render={({ field }) => (<FormItem><FormLabel>End Date</FormLabel><FormControl><Input placeholder="e.g., May 2020" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                </div>
                                {eduFields.length > 1 && <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeEdu(index)}><Trash2 className="h-4 w-4 text-destructive" /></Button>}
                            </div>
                        ))}
                         <Button type="button" variant="outline" onClick={() => appendEdu({ institution: '', degree: '', startDate: '', endDate: '' })}><PlusCircle className="mr-2 h-4 w-4" /> Add Education</Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Skills</CardTitle>
                        <CardDescription>List your key skills.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {skillFields.map((field, index) => (
                             <div key={field.id} className="flex items-center gap-2">
                                <FormField control={form.control} name={`skills.${index}.value`} render={({ field }) => (<FormItem className="flex-1"><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                                {skillFields.length > 1 && <Button type="button" variant="ghost" size="icon" onClick={() => removeSkill(index)}><Trash2 className="h-4 w-4 text-destructive" /></Button>}
                            </div>
                        ))}
                        </div>
                        <Button type="button" variant="outline" onClick={() => appendSkill({ value: '' })}><PlusCircle className="mr-2 h-4 w-4" /> Add Skill</Button>
                    </CardContent>
                </Card>
                
                <Button type="submit" size="lg" disabled={isLoading} className="w-full">
                    {isLoading ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" />Generating...</>) : (<><Wand2 className="mr-2 h-4 w-4" /> Generate Resume</>)}
                </Button>
            </form>
        </Form>
        <div className="lg:col-span-1">
            <Card className="sticky top-20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5 text-primary" /> Generated Resume</CardTitle>
                    <CardDescription>Your AI-generated resume will appear here.</CardDescription>
                </CardHeader>
                <CardContent className="min-h-[400px] bg-muted/50 rounded-b-lg">
                {isLoading && (
                    <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8">
                        <Bot className="h-12 w-12 mb-4" />
                        <p className="font-medium">Building your resume...</p>
                        <p className="text-sm">This may take a moment.</p>
                    </div>
                )}
                {resume?.resume && (
                    <pre className="whitespace-pre-wrap text-sm font-sans p-4 bg-background rounded-md">{resume.resume}</pre>
                )}
                 {!isLoading && !resume && (
                    <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8">
                        <p>Fill out the form to create your resume.</p>
                    </div>
                 )}
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
