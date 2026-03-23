import { Metadata } from 'next';
import AuditResultClient from '@/components/AuditResultClient';
import { Section } from '@/components/ui/Section';

export const metadata: Metadata = {
    title: 'Assessment Results | XareGrowth',
    description: 'View your personalized export readiness results and strategic growth recommendations.',
};

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function AuditResultPage({ params }: PageProps) {
    const { id } = await params;

    return (
        <main className="min-h-screen bg-background pt-32 pb-20 relative overflow-hidden">
            {/* Immersive Background effects */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-500/5 rounded-full blur-[160px] pointer-events-none" />
            
            <Section className="py-0 relative z-10" container={false}>
                <AuditResultClient id={id} />
            </Section>
        </main>
    );
}
