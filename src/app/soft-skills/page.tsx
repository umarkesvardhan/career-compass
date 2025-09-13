import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle } from 'lucide-react';

const softSkillsData = [
  {
    title: 'Communication',
    description: 'Effectively conveying and receiving information.',
    tips: [
      'Practice active listening: Pay full attention to what others are saying before formulating your response.',
      'Be clear and concise in your writing and speech. Avoid jargon when possible.',
      'Pay attention to non-verbal cues like body language and tone of voice.',
      'Ask open-ended questions to encourage dialogue and deeper understanding.',
    ],
  },
  {
    title: 'Teamwork',
    description: 'Collaborating effectively with others to achieve a common goal.',
    tips: [
      'Be reliable and accountable for your tasks.',
      'Offer help to teammates and be willing to ask for help when needed.',
      'Respect diverse perspectives and be open to different ideas.',
      'Communicate openly about progress, challenges, and successes.',
    ],
  },
  {
    title: 'Leadership',
    description: 'Inspiring and guiding individuals or teams to achieve their goals.',
    tips: [
      'Lead by example: Demonstrate the work ethic and values you expect from others.',
      'Empower your team by delegating tasks and trusting them to deliver.',
      'Provide constructive feedback to help others grow.',
      'Motivate your team by recognizing their contributions and celebrating wins.',
    ],
  },
  {
    title: 'Time Management',
    description: 'Organizing and planning how to divide your time between specific activities.',
    tips: [
      'Use a planner or digital tool to organize your tasks and deadlines.',
      'Prioritize tasks using a method like the Eisenhower Matrix (Urgent/Important).',
      'Break large tasks into smaller, more manageable steps.',
      'Avoid multitasking, as it can reduce focus and efficiency.',
    ],
  },
];

export default function SoftSkillsPage() {
  return (
    <>
      <PageHeader
        title="Soft Skills Development"
        description="Strengthen your professional abilities with these essential soft skills. Mastering them will enhance your collaboration, leadership, and overall effectiveness in the workplace."
      />

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {softSkillsData.map((skill) => (
          <Card key={skill.title}>
            <CardHeader>
              <CardTitle>{skill.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{skill.description}</p>
              <Accordion type="single" collapsible>
                <AccordionItem value="tips">
                  <AccordionTrigger>View Tips for Improvement</AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-3">
                      {skill.tips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 flex-shrink-0 text-primary mt-0.5" />
                          <span className="text-muted-foreground">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
