'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { handleGetRecommendations } from '@/app/actions';
import type { PersonalizedCareerRecommendationsOutput } from '@/ai/flows/personalized-career-recommendations';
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
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Bot, Loader2, Sparkles, Wand2 } from 'lucide-react';

const formSchema = z.object({
  hobbies: z.string().min(10, 'Please describe your hobbies in a bit more detail.'),
  interests: z.string().min(10, 'Please describe your interests in a bit more detail.'),
  skills: z.string().min(10, 'Please describe your skills in a bit more detail.'),
});

type FormData = z.infer<typeof formSchema>;

export default function CareerQuizForm() {
  const [recommendations, setRecommendations] = useState<PersonalizedCareerRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      hobbies: '',
      interests: '',
      skills: '',
    },
  });

  const onSubmit = async (values: FormData) => {
    setIsLoading(true);
    setRecommendations(null);
    const result = await handleGetRecommendations(values);
    setIsLoading(false);

    if (result.error || !result.data) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'An unexpected error occurred.',
      });
    } else {
      setRecommendations(result.data);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Tell Us About Yourself</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="hobbies"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What are your favorite hobbies?</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Playing guitar, hiking, building model kits..."
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      What do you enjoy doing in your free time?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="interests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What topics are you passionate about?</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Renewable energy, vintage technology, Japanese history..."
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      What do you love learning about?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="skills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What are you good at?</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Public speaking, data analysis with Excel, creative writing..."
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      List both your soft and hard skills.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Get My Career Matches
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div className="space-y-8">
        <Card className="min-h-[500px]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              Your Career Matches
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="flex flex-col items-center justify-center text-center text-muted-foreground pt-16">
                <Bot className="h-12 w-12 mb-4" />
                <p className="font-medium">Analyzing your profile...</p>
                <p className="text-sm">Our AI is finding the best career paths for you.</p>
              </div>
            )}
            {recommendations && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg">Suggested Career Paths</h3>
                  <ul className="list-disc list-inside mt-2 space-y-1 text-muted-foreground">
                    {recommendations.careerRecommendations.map((rec, index) => (
                      <li key={index}>{rec}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Why These Careers?</h3>
                  <p className="text-muted-foreground mt-2 whitespace-pre-line">
                    {recommendations.reasoning}
                  </p>
                </div>
              </div>
            )}
             {!isLoading && !recommendations && (
                <div className="flex flex-col items-center justify-center text-center text-muted-foreground pt-16">
                    <Bot className="h-12 w-12 mb-4" />
                    <p className="font-medium">Your results will appear here.</p>
                    <p className="text-sm">Fill out the form to get started.</p>
                </div>
             )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
