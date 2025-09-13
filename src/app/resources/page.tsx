import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { resources } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowUpRight } from 'lucide-react';

export default function ResourcesPage() {
    return (
        <>
            <PageHeader
                title="Resource Hub"
                description="A curated collection of verified links to useful articles, tutorials, career counseling services, and upskilling platforms to help you on your journey."
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {resources.map((resource, index) => (
                    <Card key={index} className="flex flex-col">
                        <CardHeader>
                            <Badge variant="outline" className="w-fit">{resource.category}</Badge>
                            <CardTitle className="pt-2 font-headline">{resource.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <CardDescription>{resource.description}</CardDescription>
                        </CardContent>
                        <CardFooter>
                            <Button asChild className="w-full">
                                <a href={resource.url} target="_blank" rel="noopener noreferrer">
                                    Visit Resource <ArrowUpRight className="ml-2 h-4 w-4" />
                                </a>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </>
    );
}
