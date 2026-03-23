"use client";

import { motion } from "framer-motion";
import { Search, BookOpen, Users, ArrowRight } from "lucide-react";
import Link from "next/link";

const ctaCards = [
    {
        title: "Export Readiness",
        desc: "Free self assessment of your export readiness",
        icon: Search,
        href: "/self-assessment",
        id: "export-readiness-cta",
    },
    {
        title: "Research",
        desc: "Understand markets & key capabilities you need",
        icon: BookOpen,
        href: "/knowledge-centre",
        id: "research-cta",
    },
    {
        title: "Find New Customers",
        desc: "Find and engage export clients through in-market partners",
        icon: Users,
        href: "https://xaretrust.com",
        id: "find-customers-cta",
    },
];

export default function HomeHero() {
    return (
        <section className="relative bg-background overflow-hidden">
            {/* Decorative background blobs */}
            <div className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

            {/* Hero Top Section - Standard Container */}
            <div className="relative container mx-auto px-4 pt-16 pb-24 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    {/* Eyebrow */}
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                        Your Global Expansion Partner
                    </span>

                    <h1 className="text-xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-6 text-foreground leading-[1.2] max-w-none mx-auto">
                        The SME Engine for<br />
                        <span className="text-primary whitespace-nowrap md:whitespace-normal">Export Growth &amp; International Expansion</span>
                    </h1>
                    <p className="text-lg md:text-xl text-muted-foreground mb-4 max-w-3xl mx-auto leading-relaxed">
                        Become export ready, access market intelligence,{" "}
                        <span className="text-foreground/80 font-medium">
                            and connect with in-market specialists around the world.
                        </span>
                    </p>
                </motion.div>
            </div>

            {/* CTA Banner - Redesigned for full width and brand alignment */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative group mt-12 w-full"
            >
                <div className="relative bg-gradient-to-br from-[#1e40af] via-[#1e3a8a] to-[#0a1945] px-4 md:px-8 py-14 md:py-24 shadow-2xl overflow-hidden border-t border-white/10">
                    {/* Dynamic background patterns */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.12),transparent)] opacity-40" />
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] mix-blend-overlay" />
                    
                    <div className="relative z-10 w-full max-w-7xl mx-auto">
                        <div className="flex flex-col items-center mb-16">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-[10px] font-black uppercase tracking-[0.2em] mb-6 border border-white/20">
                                <ArrowRight className="w-3.5 h-3.5" />
                                Action Center
                            </div>
                            <motion.h2 
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                                className="text-white font-bold text-2xl md:text-5xl mb-6 tracking-tight text-center"
                            >
                                Start your export &amp; international expansion journey <span className="text-blue-300 font-bold underline decoration-blue-500/30 underline-offset-8">HERE!</span>
                            </motion.h2>
                            <p className="text-blue-100/60 text-lg max-w-2xl text-center leading-relaxed">
                                Join our global ecosystem and access the specialized tools, knowledge, and network you need to succeed in international markets.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {ctaCards.map((card, i) => (
                                <motion.div
                                    key={card.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                                >
                                    <Link href={card.href} id={card.id}>
                                        <div className="relative group/card h-full bg-white border border-white/20 rounded-[2.5rem] p-8 md:p-12 text-slate-900 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1 transition-all duration-500 cursor-pointer flex flex-col items-center text-center">
                                            {/* Corner Accent */}
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-tr-[2.5rem] rounded-bl-[5rem] group-hover/card:bg-primary/10 transition-colors" />
                                            
                                            <div className="relative z-10 w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mb-8 border border-primary/20 group-hover/card:bg-primary group-hover/card:border-primary transition-all duration-500 group-hover/card:scale-110 shadow-lg">
                                                <card.icon className="w-10 h-10 text-primary group-hover/card:text-white transition-colors" />
                                            </div>
                                            
                                            <h3 className="relative z-10 font-bold text-2xl md:text-3xl mb-4 tracking-tight group-hover/card:text-primary transition-colors">
                                                {card.title}
                                            </h3>
                                            
                                            <p className="relative z-10 text-slate-500 text-base md:text-lg leading-relaxed mb-10 group-hover/card:text-slate-600 transition-colors">
                                                {card.desc}
                                            </p>
                                            
                                            <div className="relative z-10 mt-auto flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-primary group-hover:gap-3 transition-all bg-primary/5 px-6 py-3 rounded-full border border-primary/10 group-hover/card:bg-primary group-hover/card:text-white transition-colors">
                                                Get Started
                                                <ArrowRight className="w-4 h-4 transition-transform" />
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
