import { PageHeader } from '@/components/page-header';
import CareerQuizForm from './career-quiz-form';

export default function CareerQuizPage() {
  return (
    <>
      <PageHeader
        title="Career Assessment Quiz"
        description="Answer a few questions about your interests and skills to discover career paths that might be a great fit for you."
      />
      <CareerQuizForm />
    </>
  );
}
