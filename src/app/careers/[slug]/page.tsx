import { careers } from '@/lib/data';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { ArrowLeft, BookOpen, GraduationCap, Lightbulb, Link as LinkIcon } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export async function generateStaticParams() {
  return careers.map((career) => ({
    slug: career.slug,
  }));
}

export default function CareerDetailPage({ params }: { params: { slug: string } }) {
  const career = careers.find((c) => c.slug === params.slug);

  if (!career) {
    notFound();
  }

  return (
    <>
      <PageHeader title={career.title} description={career.summary}>
        <Button asChild variant="outline">
          <Link href="/careers">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Careers
          </Link>
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>About this Career</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{career.details}</p>
                </CardContent>
            </Card>
        </div>
        <div>
            <Card>
                <CardHeader>
                    <CardTitle>Industry</CardTitle>
                </CardHeader>
                <CardContent>
                    <Badge variant="secondary">{career.industry}</Badge>
                </CardContent>
            </Card>
        </div>
      </div>
      
      <Tabs defaultValue="education" className="mt-8">
        <TabsList className="grid w-full grid-cols-1 sm:w-auto sm:grid-cols-3">
          <TabsTrigger value="education"><GraduationCap className="mr-2 h-4 w-4" />Education</TabsTrigger>
          <TabsTrigger value="skills"><Lightbulb className="mr-2 h-4 w-4" />Skills</TabsTrigger>
          <TabsTrigger value="courses"><BookOpen className="mr-2 h-4 w-4" />Courses</TabsTrigger>
        </TabsList>

        <TabsContent value="education" className="mt-4">
          <Card>
            <CardHeader>
                <CardTitle>Education Requirements</CardTitle>
                <CardDescription>Common educational paths to start a career as a {career.title}.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {career.education.map((edu, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 pt-1">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{edu.degree}</h3>
                    <p className="text-sm text-muted-foreground">{edu.description}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="skills" className="mt-4">
          <Card>
             <CardHeader>
                <CardTitle>Key Skills</CardTitle>
                <CardDescription>Essential skills to succeed as a {career.title}.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {career.skills.map((skill, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 pt-1">
                    <Lightbulb className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{skill.skill}</h3>
                    <p className="text-sm text-muted-foreground">{skill.description}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="courses" className="mt-4">
          <Card>
             <CardHeader>
                <CardTitle>Recommended Courses</CardTitle>
                <CardDescription>Kickstart your learning with these popular online courses.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {career.courses.map((course, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex gap-4">
                     <div className="flex-shrink-0 pt-1">
                        <BookOpen className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h3 className="font-semibold">{course.title}</h3>
                        <p className="text-sm text-muted-foreground">{course.platform}</p>
                    </div>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <a href={course.url} target="_blank" rel="noopener noreferrer">
                      View Course <LinkIcon className="ml-2 h-3 w-3" />
                    </a>
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>
    </>
  );
}
