import { Metadata } from 'next';
import SelfAssessmentClient from '@/components/SelfAssessmentClient';
import { Section } from '@/components/ui/Section';

export const metadata: Metadata = {
    title: 'Self-Assessment | XareGrowth',
    description: 'Assess your export readiness and get personalized growth strategies for international expansion.',
};

export default function SelfAssessmentPage() {
    return (
        <main className="min-h-screen bg-background pt-32 pb-20 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
            
            <Section className="py-0 relative z-10">
                <SelfAssessmentClient />
            </Section>
        </main>
    );
}
