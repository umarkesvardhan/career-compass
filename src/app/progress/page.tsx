import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { progressItems } from '@/lib/data';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

export default function ProgressPage() {
    const completedCount = progressItems.filter(item => item.completed).length;
    const totalCount = progressItems.length;
    const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
    
    const categories = [...new Set(progressItems.map(item => item.category))];

    return (
        <>
            <PageHeader
                title="Track Your Progress"
                description="Set your career goals and track your accomplishments. Mark items as complete to see your progress."
            />
            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Overall Progress</CardTitle>
                        <CardDescription>You have completed {completedCount} of {totalCount} goals.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Progress value={progressPercentage} className="w-full" />
                    </CardContent>
                </Card>

                {categories.map(category => {
                    const categoryItems = progressItems.filter(item => item.category === category);
                    return (
                        <Card key={category}>
                            <CardHeader>
                                <CardTitle>{category}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {categoryItems.map(item => (
                                    <div key={item.id} className="flex items-center space-x-3 p-3 rounded-md border bg-card hover:bg-muted/50 transition-colors">
                                        <Checkbox id={item.id} checked={item.completed} />
                                        <Label htmlFor={item.id} className={`flex-grow ${item.completed ? 'line-through text-muted-foreground' : ''}`}>
                                            {item.title}
                                        </Label>
                                        <Badge variant={item.completed ? 'default' : 'secondary'}>
                                            {item.completed ? 'Completed' : 'Pending'}
                                        </Badge>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </>
    );
}
