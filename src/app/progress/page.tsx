import { PageHeader } from '@/components/page-header';
import ProgressTracker from './progress-tracker';

export default function ProgressPage() {

    return (
        <>
            <PageHeader
                title="Track Your Progress"
                description="Select a career to generate a personalized roadmap. Set your goals and track your accomplishments."
            />
            <ProgressTracker />
        </>
    );
}
