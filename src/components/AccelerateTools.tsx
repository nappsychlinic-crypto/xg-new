"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";

const tools = [
    {
        id: "trust-score",
        href: "/self-assessment",
        image: "/images/solutions/ts.png",
        label: "Export Readiness",
        desc: "Convert clients faster by building instant brand credibility and market trust through a self assessment of your readiness.",
        badge: null,
        badgeColor: "",
        available: true,
    },
    {
        id: "digital-sales",
        href: "#",
        image: "/images/solutions/digital-sales.png",
        label: "Digital Sales Support Tools",
        desc: "Increase sales effectiveness with AI enabled tools designed for SMEs.",
        badge: "Coming Soon",
        badgeColor: "bg-amber-600/20 text-amber-600",
        available: false,
    },
];

export default function AccelerateTools() {
    return (
        <section className="relative py-28 bg-white dark:bg-slate-950 overflow-hidden">
            <div className="container mx-auto px-4 mb-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-6 border border-primary/20">
                        <Zap className="w-3.5 h-3.5" />
                        Performance Tools
                    </div>
                    <h2 className="text-2xl md:text-5xl font-bold text-foreground mb-6 tracking-tight text-center">
                        Accelerate export growth with
                        <span className="text-primary font-bold"> the right tools</span>
                    </h2>
                    <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
                        Build brand credibility &amp; manage export sales more effectively with our specialized solution suite.
                    </p>
                </motion.div>
            </div>

            <div className="relative w-full max-w-screen-2xl mx-auto overflow-hidden px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0">
                    {/* Card 1: Trust Score (Image Left, Text Right) */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="flex w-full"
                    >
                        <div className="w-full bg-white border border-slate-200 rounded-[3rem] lg:rounded-none lg:rounded-l-[5rem] overflow-hidden flex flex-col md:flex-row group hover:border-primary/30 transition-all duration-500">
                            {/* Image Part - Outer left */}
                            <div className="w-full md:w-1/2 h-[350px] md:h-[500px] relative flex items-end justify-center overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
                                <Image
                                    src="/images/solutions/sekim.png"
                                    alt="Trust Score"
                                    fill
                                    priority
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-contain p-4 md:p-8 pt-10 transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                            {/* Text Part - Inner right */}
                            <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-14 flex flex-col justify-center bg-white">
                                <h3 className="text-2xl lg:text-4xl font-black text-slate-900 mb-4 lg:mb-6 tracking-tighter text-center md:text-right leading-tight">
                                    Trust Score
                                </h3>
                                <p className="text-lg lg:text-xl text-slate-600 font-medium leading-tight text-center md:text-right">
                                    Convert clients faster<br />with credibility
                                </p>
                                <div className="mt-8 flex justify-center md:justify-end">
                                    <a
                                        href="https://xaretrust.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        id="trust-score-explore"
                                        className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary/10 text-primary font-bold hover:bg-primary hover:text-white transition-all shadow-lg group/btn"
                                    >
                                        Explore Tool
                                        <ArrowRight className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 2: Digital Sales Support Tools (Text Left, Image Right) */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="flex w-full"
                    >
                        <div className="w-full bg-white border border-slate-200 lg:border-l-0 rounded-[3rem] lg:rounded-none lg:rounded-r-[5rem] overflow-hidden flex flex-col-reverse md:flex-row group hover:border-primary/30 transition-all duration-500">
                            {/* Text Part - Inner left */}
                            <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-14 flex flex-col justify-center bg-white order-2 md:order-1">
                                <div className="flex flex-col items-center md:items-start">
                                    <h3 className="text-2xl lg:text-4xl font-black text-slate-900 mb-4 lg:mb-6 tracking-tighter text-center md:text-left leading-tight">
                                        Digital Sales<br />Support Tools
                                    </h3>
                                    <p className="text-lg lg:text-xl text-slate-600 font-medium leading-tight text-center md:text-left mb-8">
                                        Increase sales effectiveness<br />with AI enabled tools
                                    </p>
                                    <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-orange-50 text-orange-600 text-xs font-black uppercase tracking-[0.2em] border border-orange-600/20 shadow-sm">
                                        <Zap className="w-3.5 h-3.5" />
                                        Coming Soon
                                    </div>
                                </div>
                            </div>
                            {/* Image Part - Outer right */}
                            <div className="w-full md:w-1/2 h-[350px] md:h-[500px] relative flex items-end justify-center overflow-hidden order-1 md:order-2">
                                <div className="absolute inset-0 bg-gradient-to-bl from-primary/5 to-transparent pointer-events-none" />
                                <Image
                                    src="/images/solutions/digital-sales.png"
                                    alt="Digital Sales Support Tools"
                                    fill
                                    priority
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-contain p-4 md:p-8 pt-10 transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

function ToolCard({ tool }: { tool: typeof tools[number] }) {
    return (
        <div className={`relative h-full rounded-[2.5rem] border overflow-hidden transition-all duration-500
            ${tool.available
                ? "border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 shadow-xl hover:shadow-2xl hover:shadow-primary/5 group-hover:-translate-y-2"
                : "border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/5 opacity-80"
            }`}
        >
            {/* Glossy overlay for available cards */}
            {tool.available && (
                <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent dark:from-white/5 dark:to-transparent pointer-events-none" />
            )}

            <div className="p-8 md:p-12 flex flex-col items-center text-center gap-8">
                {/* Image container - resized for much more impact */}
                <div className={`relative w-full max-w-[280px] aspect-[4/3] rounded-3xl overflow-hidden bg-white dark:bg-muted/20 border border-slate-100 dark:border-white/10 shadow-inner flex items-center justify-center p-6 transition-all duration-500
                    ${tool.available ? "group-hover:scale-105 group-hover:rotate-1" : ""}
                `}>
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent opacity-50" />
                    <Image
                        src={tool.image}
                        alt={tool.label}
                        width={240}
                        height={180}
                        className="object-contain relative z-10"
                    />
                </div>

                {/* Content */}
                <div className="flex-1 w-full max-w-sm">
                    {tool.badge && (
                        <span className={`inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full mb-4 ${tool.badgeColor}`}>
                            <Zap className="w-3 h-3" />
                            {tool.badge}
                        </span>
                    )}
                    <h3 className={`text-2xl md:text-3xl font-bold mb-3 transition-colors leading-tight tracking-tight
                        ${tool.available ? "text-slate-900 dark:text-white group-hover:text-primary" : "text-slate-400 dark:text-slate-500"}`}
                    >
                        {tool.label}
                    </h3>
                    <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed mb-6">{tool.desc}</p>

                    {tool.available && (
                        <div className="inline-flex items-center gap-2 text-sm font-bold text-primary group-hover:gap-3 transition-all">
                            Explore Tool
                            <ArrowRight className="w-4 h-4" />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
