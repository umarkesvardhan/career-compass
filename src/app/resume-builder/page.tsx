import { PageHeader } from '@/components/page-header';
import ResumeBuilderForm from './resume-builder-form';

export default function ResumeBuilderPage() {
  return (
    <>
      <PageHeader
        title="AI Resume Builder"
        description="Fill in your details below to generate a professional resume with our AI-powered tool. The more detail you provide, the better the result."
      />
      <ResumeBuilderForm />
    </>
  );
}
