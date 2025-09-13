import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { webDevProjects, uiUxProjects } from '@/lib/portfolio-data';
import { Code, PenTool } from 'lucide-react';

const difficultyOrder = ['Beginner', 'Intermediate', 'Advanced'];

export default function PortfolioBuilderPage() {
  const renderProjects = (projects: typeof webDevProjects) => (
    <div className="space-y-6">
      {difficultyOrder.map((difficulty) => {
        const filteredProjects = projects.filter(
          (p) => p.difficulty === difficulty
        );
        if (filteredProjects.length === 0) return null;
        return (
          <div key={difficulty}>
            <h3 className="text-xl font-semibold mb-4">{difficulty}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <Card key={project.title} className="flex flex-col">
                  <CardHeader>
                    <CardTitle>{project.title}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <div className="flex flex-wrap gap-2">
                      {project.skills.map((skill) => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      <PageHeader
        title="Portfolio Builder"
        description="A strong portfolio is crucial. Here are some project ideas to showcase your skills, from beginner to advanced."
      />

      <Tabs defaultValue="web-dev" className="w-full">
        <TabsList className="grid w-full grid-cols-1 sm:w-auto sm:grid-cols-2 mb-6">
          <TabsTrigger value="web-dev">
            <Code className="mr-2 h-4 w-4" /> Web Development
          </TabsTrigger>
          <TabsTrigger value="ui-ux">
            <PenTool className="mr-2 h-4 w-4" /> UI/UX Design
          </TabsTrigger>
        </TabsList>
        <TabsContent value="web-dev">
          {renderProjects(webDevProjects)}
        </TabsContent>
        <TabsContent value="ui-ux">{renderProjects(uiUxProjects)}</TabsContent>
      </Tabs>
    </>
  );
}
