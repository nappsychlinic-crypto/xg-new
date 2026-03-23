"use client";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";

const faqs = [
    {
        id: "faq-1",
        question: "What is XareGrowth and how does it help SMEs?",
        answer: `XareGrowth is a platform that helps SMEs address three important challenges they face:

1. **Readiness**: Understand which are their main readiness gaps to be effective in growing their export sales or expand their operations to international markets.
2. **Knowledge**: Understand which are the markets that represent the biggest opportunity to them based on factors such as market trends, regulatory constraints, competitive landscape or structure of distribution channels.
3. **Execution**: Give SMEs access to specialists around the world that can represent their interests and execute their plans to enter and grow in those markets that have been defined as a priority.

To achieve the above objectives, XareGrowth integrates knowledge, a global network of specialists and technology under a platform that is affordable and easy to use for SMEs.`,
    },
    {
        id: "faq-2",
        question: "What guarantee do I have that I will achieve results?",
        answer: `Success depends on multiple factors. Some factors are external, or market related, some are internal and relate to a company's competitiveness.

Expanding outside your domestic market is not an easy task as it takes companies outside their comfort zone, forcing them to adapt to remain competitive in markets where customer behaviours, channel structures and competitive landscapes are different.

These are challenges that often make SMEs afraid of pursuing international expansion initiatives. XareGrowth doesn't guarantee success, but it offers SMEs with access to knowledge, expertise and tools to increase the probability of success.`,
    },
    {
        id: "faq-3",
        question: "How can I become part of this ecosystem?",
        answer: `If you are a brand that wants to share your experiences, you can be an active user in our community message boards where other companies may appreciate to learn about your experiences and lessons learnt.

If you are a specialist that wants to be part of the partner ecosystem in your market then please contact us at xaregrowth@sekim-international.com and we will be happy to explore collaboration opportunities with you.`,
    },
    {
        id: "faq-4",
        question: "How can I engage with other SMEs and learn from their experiences?",
        answer: `Our community forums aim to bring brands and specialists together to help answer questions you may have. We also run periodic webinars where SMEs share their experiences and lessons learnt while expanding their business in international markets.

As the community grows we are also planning to run offline events in Singapore where companies have the opportunity to engage with other members willing to share their experience.`,
    },
    {
        id: "faq-5",
        question: "How much is the subscription to XareGrowth?",
        answer: `XareGrowth offers some free access to some content and tools that SMEs can benefit from to understand the value the platform brings to their international expansion process. Once you understand what XareGrowth is and how it can help you, you can check the different subscription tiers and choose the one that works best for your needs.`,
    },
];

// JSON-LD FAQ schema for SEO
const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer.replace(/\*\*(.*?)\*\*/g, "$1"),
        },
    })),
};

export default function HomeFAQ() {
    return (
        <>
            {/* JSON-LD for SEO */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <section className="relative py-28 px-4 bg-gradient-to-br from-[#1e40af] via-[#1e3a8a] to-[#0a1945] overflow-hidden" aria-label="Frequently Asked Questions">
                {/* Background elements matched to Communities/Hero CTA banner */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.1),transparent)] opacity-40 pointer-events-none" />
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
                
                <div className="relative container mx-auto max-w-4xl">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-[10px] font-bold uppercase tracking-widest mb-4 border border-white/10">
                            <HelpCircle className="w-3.5 h-3.5" />
                            Getting Started
                        </div>
                        <h2 className="text-2xl md:text-5xl font-bold text-white tracking-tight text-center">
                            Frequently Asked <span className="text-blue-300 font-bold">Questions</span>
                        </h2>
                    </motion.div>

                    <Accordion type="single" collapsible className="space-y-4">
                        {faqs.map((faq, idx) => (
                            <motion.div
                                key={faq.id}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <AccordionItem
                                    value={faq.id}
                                    className="border border-white/20 rounded-2xl overflow-hidden bg-white px-6 hover:shadow-2xl hover:shadow-white/5 transition-all duration-300 no-underline group shadow-lg"
                                >
                                    <AccordionTrigger className="text-slate-900 text-left text-base md:text-lg font-bold hover:no-underline group-data-[state=open]:text-primary transition-colors py-6">
                                        {faq.question}
                                    </AccordionTrigger>
                                    <AccordionContent className="text-slate-500 text-sm md:text-base leading-relaxed whitespace-pre-line pb-6">
                                        <div className="h-px w-full bg-slate-100 mb-6" />
                                        {faq.answer.split('\n\n').map((paragraph, i) => (
                                            <p key={i} className="mb-4 last:mb-0">
                                                {paragraph.split('**').map((part, j) => 
                                                    j % 2 === 1 ? <strong key={j} className="text-primary font-bold">{part}</strong> : part
                                                )}
                                            </p>
                                        ))}
                                    </AccordionContent>
                                </AccordionItem>
                            </motion.div>
                        ))}
                    </Accordion>
                </div>
            </section>
        </>
    );
}
