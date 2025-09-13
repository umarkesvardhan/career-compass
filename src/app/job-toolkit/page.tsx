import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Github, Linkedin, Mail } from 'lucide-react';

const linkedinTips = [
    'Use a professional headshot.',
    'Write a compelling, keyword-rich headline.',
    'Craft a detailed summary that tells your career story.',
    'Get recommendations from colleagues and mentors.',
    'Post relevant content and engage with your network.',
];

const githubTips = [
    'Create a clear and concise bio.',
    'Pin your best projects to your profile.',
    'Use a README.md for each project with clear descriptions.',
    'Contribute to open-source projects to showcase collaboration skills.',
    'Maintain a consistent commit history.',
];

export default function JobToolkitPage() {
  return (
    <>
      <PageHeader
        title="Job Application Toolkit"
        description="Optimize your professional profiles and craft the perfect cover letter to stand out to recruiters."
      />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Linkedin className="h-5 w-5 text-primary" /> LinkedIn Profile Optimization
                </CardTitle>
                <CardDescription>Make your LinkedIn profile recruiter-ready.</CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="space-y-3">
                    {linkedinTips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 flex-shrink-0 text-primary mt-0.5" />
                            <span className="text-muted-foreground">{tip}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Github className="h-5 w-5 text-primary" /> GitHub Profile Best Practices
                </CardTitle>
                <CardDescription>Showcase your coding skills effectively.</CardDescription>
            </CardHeader>
            <CardContent>
                 <ul className="space-y-3">
                    {githubTips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 flex-shrink-0 text-primary mt-0.5" />
                            <span className="text-muted-foreground">{tip}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
      </div>

      <div className="mt-8">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Mail className="h-5 w-5 text-primary" /> Cover Letter Template
                </CardTitle>
                <CardDescription>A simple but effective template for your cover letters.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="p-4 bg-muted/50 rounded-md border text-sm text-muted-foreground space-y-4">
                    <p>[Your Name]</p>
                    <p>[Your Address] | [Your Email] | [Your Phone Number]</p>
                    <p>[Date]</p>
                    <p>[Hiring Manager Name] (If known, otherwise use title)</p>
                    <p>[Hiring Manager Title]</p>
                    <p>[Company Name]</p>
                    <p>[Company Address]</p>
                    <br />
                    <p><strong>Dear [Mr./Ms./Mx. Last Name],</strong></p>
                    <p>I am writing to express my enthusiastic interest in the [Job Title] position at [Company Name], which I discovered on [Platform where you saw the ad]. With my background in [Your Field, e.g., Web Development] and my passion for [Specific interest related to the company], I am confident I would be a valuable asset to your team.</p>
                    <p>In my previous role at [Previous Company], I was responsible for [mention 1-2 key responsibilities]. One of my proudest achievements was [mention a specific accomplishment with a quantifiable result, e.g., increasing user engagement by 15%]. This experience has honed my skills in [mention 2-3 key skills from the job description, e.g., React, Figma, user research].</p>
                    <p>I am particularly drawn to [Company Name] because of [mention something specific you admire about the company, e.g., its commitment to user-centric design, its innovative work in the AI space]. I am eager to contribute my skills and grow with a team that values [mention a company value].</p>
                    <p>Thank you for your time and consideration. I have attached my resume for your review and welcome the opportunity to discuss my qualifications further.
                    </p>
                    <br />
                    <p>Sincerely,</p>
                    <p>[Your Name]</p>
                </div>
            </CardContent>
        </Card>
      </div>
    </>
  );
}
