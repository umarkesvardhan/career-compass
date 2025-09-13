import { PageHeader } from '@/components/page-header';
import InterviewPrepForm from './interview-prep-form';

export default function InterviewPrepPage() {
  return (
    <>
      <PageHeader
        title="AI Interview Prep"
        description="Select a career field and our AI will generate common interview questions to help you practice and succeed."
      />
      <InterviewPrepForm />
    </>
  );
}
