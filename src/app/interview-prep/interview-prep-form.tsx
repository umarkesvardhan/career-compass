'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { handleGenerateInterviewQuestions } from '@/app/actions';
import type { GenerateInterviewQuestionsOutput } from '@/ai/flows/interview-question-generator';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Bot, Loader2, Sparkles, Wand2 } from 'lucide-react';
import { careers } from '@/lib/data';

const formSchema = z.object({
  careerField: z.string().min(1, 'Please select a career field.'),
});

type FormData = z.infer<typeof formSchema>;

export default function InterviewPrepForm() {
  const [questions, setQuestions] = useState<GenerateInterviewQuestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      careerField: '',
    },
  });

  const onSubmit = async (values: FormData) => {
    setIsLoading(true);
    setQuestions(null);
    const result = await handleGenerateInterviewQuestions(values);
    setIsLoading(false);

    if (result.error || !result.data) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'An unexpected error occurred.',
      });
    } else {
      setQuestions(result.data);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Select Career Field</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                  control={form.control}
                  name="careerField"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Career Field</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a career to practice for" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {careers.map((career) => (
                            <SelectItem key={career.slug} value={career.title}>
                              {career.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="mr-2 h-4 w-4" />
                      Generate Questions
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
      
      <div className="lg:col-span-2">
         <Card className="min-h-[500px]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              Your Interview Questions
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="flex flex-col items-center justify-center text-center text-muted-foreground pt-16">
                <Bot className="h-12 w-12 mb-4" />
                <p className="font-medium">Generating interview questions...</p>
                <p className="text-sm">Our AI is preparing questions for you.</p>
              </div>
            )}
            {questions && (
              <Accordion type="single" collapsible className="w-full">
                {questions.questions.map((q, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger>{q.question}</AccordionTrigger>
                    <AccordionContent className="whitespace-pre-line text-muted-foreground">
                      <h4 className="font-semibold text-foreground mb-2">Success Tip:</h4>
                      {q.tip}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}
             {!isLoading && !questions && (
                <div className="flex flex-col items-center justify-center text-center text-muted-foreground pt-16">
                    <Bot className="h-12 w-12 mb-4" />
                    <p className="font-medium">Your questions will appear here.</p>
                    <p className="text-sm">Select a career field to get started.</p>
                </div>
             )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
