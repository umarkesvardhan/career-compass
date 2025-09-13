'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { careers } from '@/lib/data';
import type { Career } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CareersPage() {
  return (
    <>
      <PageHeader
        title="Explore Career Paths"
        description="Discover various career fields to find the one that aligns with your passions and skills. Click on any card to learn more about the requirements, skills, and potential courses."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {careers.map((career: Career) => (
          <Card key={career.slug} className="flex flex-col">
            <CardHeader>
              <Badge variant="secondary" className="w-fit">
                {career.industry}
              </Badge>
              <CardTitle className="pt-2 font-headline">{career.title}</CardTitle>
              <CardDescription>{career.summary}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1" />
            <CardFooter>
              <Button asChild variant="outline" className="w-full">
                <Link href={`/careers/${career.slug}`}>
                  View Details <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  );
}
