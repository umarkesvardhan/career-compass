import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Bot, Briefcase, FileText, GanttChartSquare, Library, Mic, Target } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    title: 'Explore Career Options',
    description: 'Browse a categorized list of careers to find your perfect fit.',
    href: '/careers',
    icon: Briefcase,
  },
  {
    title: 'AI Resume Builder',
    description: 'Generate a professional resume tailored to your experience.',
    href: '/resume-builder',
    icon: FileText,
  },
  {
    title: 'Get Career Recommendations',
    description: 'Receive personalized suggestions based on your skills and interests.',
    href: '/recommendations',
    icon: Bot,
  },
   {
    title: 'AI Interview Prep',
    description: 'Practice with AI-generated questions for your target career.',
    href: '/interview-prep',
    icon: Mic,
  },
  {
    title: 'Track Your Progress',
    description: 'Set goals and monitor your achievements on your career journey.',
    href: '/progress',
    icon: Target,
  },
  {
    title: 'Resource Hub',
    description: 'Access articles, tutorials, and courses to upskill yourself.',
    href: '/resources',
    icon: Library,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <Card className="overflow-hidden">
        <div className="bg-primary/10 p-8 md:p-12">
          <div className="flex flex-col gap-4">
            <GanttChartSquare className="h-12 w-12 text-primary" />
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight font-headline">
              Welcome to Career Compass
            </h1>
            <p className="text-muted-foreground max-w-2xl text-lg">
              Your ultimate guide to navigating the professional world. Explore
              careers, build your resume, and get personalized advice to chart a
              course for success.
            </p>
            <div className="mt-4">
              <Button asChild size="lg">
                <Link href="/careers">
                  Start Exploring <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card
            key={feature.title}
            className="flex flex-col transition-all hover:shadow-lg"
          >
            <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <CardTitle className="font-headline">{feature.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
            <div className="p-6 pt-0">
               <Button asChild variant="outline" className="w-full">
                <Link href={feature.href}>
                  Go to {feature.title.split(' ')[0]}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
