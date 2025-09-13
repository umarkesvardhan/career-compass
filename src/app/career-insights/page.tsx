import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  ArrowUpRight,
  Briefcase,
  Code,
  Globe,
  Link as LinkIcon,
  Palette,
  Users,
} from 'lucide-react';

const trendingSkills = {
  webDev: [
    { name: 'React & Next.js', description: 'The dominant ecosystem for building modern web applications.' },
    { name: 'TypeScript', description: 'Adds static typing to JavaScript for more robust code.' },
    { name: 'Tailwind CSS', description: 'A utility-first CSS framework for rapid UI development.' },
    { name: 'Serverless Functions', description: 'Building backend logic without managing servers (e.g., Vercel, Netlify).' },
  ],
  uiUx: [
    { name: 'Figma', description: 'The industry-standard tool for collaborative interface design.' },
    { name: 'Design Systems', description: 'Creating and managing a library of reusable components.' },
    { name: 'User Research', description: 'Advanced techniques for gathering qualitative and quantitative data.' },
    { name: 'AI in Design', description: 'Using AI tools to assist in ideation and prototyping.' },
  ],
};

const platforms = [
  { name: 'Upwork', url: 'https://www.upwork.com/', category: 'Freelance' },
  { name: 'Fiverr', url: 'https://www.fiverr.com/', category: 'Freelance' },
  { name: 'Toptal', url: 'https://www.toptal.com/', category: 'Freelance' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/jobs/', category: 'Internship/Job' },
  { name: 'Internshala', url: 'https://internshala.com/', category: 'Internship/Job' },
  { name: 'Glassdoor', url: 'https://www.glassdoor.com/index.htm', category: 'Internship/Job' },
];

const communities = [
    { name: 'r/webdev on Reddit', url: 'https://www.reddit.com/r/webdev/', category: 'Web Development' },
    { name: 'r/UXDesign on Reddit', url: 'https://www.reddit.com/r/UXDesign/', category: 'UI/UX Design' },
    { name: 'Dev Community', url: 'https://dev.to/', category: 'Web Development' },
    { name: 'Designer Hangout', url: 'https://www.designerhangout.co/', category: 'UI/UX Design' },
];

export default function CareerInsightsPage() {
  return (
    <>
      <PageHeader
        title="Career Insights"
        description="Stay ahead of the curve with the latest trends, platforms, and communities in Web Development and UI/UX Design."
      />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Trending Skills */}
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5 text-primary" /> Web Dev Trends
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {trendingSkills.webDev.map((skill) => (
                <div key={skill.name}>
                  <h3 className="font-semibold">{skill.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {skill.description}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5 text-primary" /> UI/UX Trends
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {trendingSkills.uiUx.map((skill) => (
                <div key={skill.name}>
                  <h3 className="font-semibold">{skill.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {skill.description}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
        
        <div className="space-y-8">
            {/* Job Platforms */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Briefcase className="h-5 w-5 text-primary" /> Job & Freelance Platforms
                    </CardTitle>
                    <CardDescription>Find your next opportunity on these top platforms.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                    {platforms.map((platform) => (
                        <a
                        key={platform.name}
                        href={platform.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 rounded-md border bg-card hover:bg-muted/50 transition-colors"
                        >
                        <div>
                            <h3 className="font-semibold">{platform.name}</h3>
                            <p className="text-sm text-muted-foreground">{platform.category}</p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                        </a>
                    ))}
                </CardContent>
            </Card>

             {/* Communities */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" /> Mentorship & Community
                    </CardTitle>
                    <CardDescription>Connect with peers and mentors in these communities.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                    {communities.map((community) => (
                        <a
                        key={community.name}
                        href={community.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 rounded-md border bg-card hover:bg-muted/50 transition-colors"
                        >
                        <div>
                            <h3 className="font-semibold">{community.name}</h3>
                            <p className="text-sm text-muted-foreground">{community.category}</p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                        </a>
                    ))}
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
