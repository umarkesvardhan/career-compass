'use client';

import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Briefcase,
  FileText,
  GanttChartSquare,
  LayoutDashboard,
  Mic,
  Settings,
  Target,
  FileQuestion,
  Sparkles,
  Palette,
  TrendingUp,
  Wrench,
} from 'lucide-react';

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/careers', label: 'Explore Careers', icon: Briefcase },
  { href: '/career-quiz', label: 'Career Quiz', icon: FileQuestion },
  { href: '/resume-builder', label: 'AI Resume Builder', icon: FileText },
  { href: '/interview-prep', label: 'AI Interview Prep', icon: Mic },
  { href: '/progress', label: 'My Progress', icon: Target },
  { href: '/soft-skills', label: 'Soft Skills', icon: Sparkles },
  { href: '/portfolio-builder', label: 'Portfolio Builder', icon: Palette },
  { href: '/career-insights', label: 'Career Insights', icon: TrendingUp },
  { href: '/job-toolkit', label: 'Job Toolkit', icon: Wrench },
];

export function AppSidebarNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2 font-bold text-xl font-headline">
            <GanttChartSquare className="h-6 w-6 text-primary" />
            <span>Career Compass</span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {links.map((link) => (
            <SidebarMenuItem key={link.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === link.href}
                className="justify-start"
              >
                <Link href={link.href}>
                  <link.icon className="h-4 w-4" />
                  <span>{link.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="justify-start">
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
