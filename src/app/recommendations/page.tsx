import { PageHeader } from '@/components/page-header';
import RecommendationsForm from './recommendations-form';

export default function RecommendationsPage() {
  return (
    <>
      <PageHeader
        title="Personalized Career Recommendations"
        description="Not sure where to start? Tell us about your hobbies, interests, and skills, and our AI will suggest career paths tailored just for you."
      />
      <RecommendationsForm />
    </>
  );
}
