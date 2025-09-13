'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { handleGenerateProgressRoadmap, handleGenerateTaskBreakdown } from '@/app/actions';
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Bot, ChevronDown, Loader2, Target, Wand2 } from 'lucide-react';
import { careers } from '@/lib/data';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  careerField: z.string().min(1, 'Please select a career field.'),
});

type FormData = z.infer<typeof formSchema>;
type Task = {
    task: string;
    completed: boolean;
}
type ProgressItem = {
    id: number;
    title: string;
    category: string;
    completed: boolean;
    tasks?: Task[];
    tasksLoading?: boolean;
}

export default function ProgressTracker() {
  const [roadmap, setRoadmap] = useState<ProgressItem[]>([]);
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
    setRoadmap([]);
    const result = await handleGenerateProgressRoadmap(values);
    setIsLoading(false);

    if (result.error || !result.data) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'An unexpected error occurred.',
      });
    } else {
      setRoadmap(result.data.roadmap.map(item => ({...item, completed: false})));
    }
  };

  const handleCheckboxChange = (id: number) => {
    setRoadmap(prev => 
        prev.map(item => 
            item.id === id ? {...item, completed: !item.completed} : item
        )
    );
  }

  const handleTaskCheckboxChange = (milestoneId: number, taskIndex: number) => {
    setRoadmap(prev =>
        prev.map(item => {
            if (item.id === milestoneId && item.tasks) {
                const newTasks = [...item.tasks];
                newTasks[taskIndex].completed = !newTasks[taskIndex].completed;
                return {...item, tasks: newTasks};
            }
            return item;
        })
    );
  }

  const fetchTasks = async (milestoneId: number) => {
    const milestone = roadmap.find(item => item.id === milestoneId);
    if (!milestone || milestone.tasks) return;

    setRoadmap(prev => prev.map(item => item.id === milestoneId ? {...item, tasksLoading: true} : item));
    const result = await handleGenerateTaskBreakdown({ milestoneTitle: milestone.title });
    setRoadmap(prev => prev.map(item => {
        if (item.id === milestoneId) {
            if (result.error || !result.data) {
                toast({ variant: 'destructive', title: 'Error', description: 'Failed to generate tasks.' });
                return {...item, tasksLoading: false };
            }
            const tasks = result.data.tasks.map(t => ({...t, completed: false}));
            return {...item, tasks, tasksLoading: false};
        }
        return item;
    }));
  }

  const completedCount = roadmap.filter(item => item.completed).length;
  const totalCount = roadmap.length;
  const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
  const categories = [...new Set(roadmap.map(item => item.category))];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle>Select Career</CardTitle>
                    <CardDescription>Generate a roadmap for your desired career.</CardDescription>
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
                                    <SelectValue placeholder="Select a career" />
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
                            Generate Roadmap
                            </>
                        )}
                        </Button>
                    </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-2">
            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Overall Progress</CardTitle>
                        <CardDescription>
                            {totalCount > 0 ? `You have completed ${completedCount} of ${totalCount} goals.` : 'Generate a roadmap to get started.'}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Progress value={progressPercentage} className="w-full" />
                    </CardContent>
                </Card>

                 {isLoading && (
                    <div className="flex flex-col items-center justify-center text-center text-muted-foreground pt-16">
                        <Bot className="h-12 w-12 mb-4" />
                        <p className="font-medium">Generating your career roadmap...</p>
                        <p className="text-sm">Our AI is preparing milestones for you.</p>
                    </div>
                )}

                {!isLoading && roadmap.length === 0 && (
                     <div className="flex flex-col items-center justify-center text-center text-muted-foreground pt-16">
                        <Target className="h-12 w-12 mb-4" />
                        <p className="font-medium">Your progress plan will appear here.</p>
                        <p className="text-sm">Select a career to generate your personalized roadmap.</p>
                    </div>
                )}

                {categories.map(category => {
                    const categoryItems = roadmap.filter(item => item.category === category);
                    if (categoryItems.length === 0) return null;
                    return (
                        <Card key={category}>
                            <CardHeader>
                                <CardTitle>{category}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {categoryItems.map(item => (
                                    <Collapsible key={item.id} className="space-y-4">
                                        <div className="flex items-center space-x-3 p-3 rounded-md border bg-card hover:bg-muted/50 transition-colors">
                                            <Checkbox id={String(item.id)} checked={item.completed} onCheckedChange={() => handleCheckboxChange(item.id)} />
                                            <Label htmlFor={String(item.id)} className={`flex-grow ${item.completed ? 'line-through text-muted-foreground' : ''}`}>
                                                {item.title}
                                            </Label>
                                            <Badge variant={item.completed ? 'default' : 'secondary'} className="hidden sm:inline-flex">
                                                {item.completed ? 'Completed' : 'Pending'}
                                            </Badge>
                                            <CollapsibleTrigger asChild>
                                                <Button variant="ghost" size="sm" onClick={() => fetchTasks(item.id)}>
                                                    <span className="hidden sm:inline">Show Tasks</span>
                                                    <ChevronDown className="h-4 w-4 sm:ml-2" />
                                                </Button>
                                            </CollapsibleTrigger>
                                        </div>
                                        <CollapsibleContent className="pl-8 pr-4 pb-2 space-y-3">
                                            {item.tasksLoading && (
                                                <div className="space-y-2">
                                                    <Skeleton className="h-4 w-3/4" />
                                                    <Skeleton className="h-4 w-1/2" />
                                                    <Skeleton className="h-4 w-2/3" />
                                                </div>
                                            )}
                                            {item.tasks?.map((task, index) => (
                                                <div key={index} className="flex items-center space-x-3">
                                                    <Checkbox id={`${item.id}-task-${index}`} checked={task.completed} onCheckedChange={() => handleTaskCheckboxChange(item.id, index)} />
                                                    <Label htmlFor={`${item.id}-task-${index}`} className={`flex-grow text-sm ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                                                        {task.task}
                                                    </Label>
                                                </div>
                                            ))}
                                        </CollapsibleContent>
                                    </Collapsible>
                                ))}
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </div>
    </div>
  );
}
