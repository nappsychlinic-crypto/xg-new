"use client";

import { Send } from "lucide-react";
import { motion } from "framer-motion";
import EnquiryForm from "./EnquiryForm";

export default function ContactSection() {
    return (
        <section className="relative py-28 px-4 bg-white dark:bg-[#020617]" id="contact">
            {/* Background elements */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="relative container mx-auto max-w-4xl">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest mb-4">
                        <Send className="w-3 h-3" />
                        Connect With Us
                    </div>
                    <h2 className="text-2xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight text-center">
                        Want to Know More? <span className="text-primary font-bold">Contact us now!</span>
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">
                        Tell us about your expansion goals and we&apos;ll match you with the right expertise and tools.
                    </p>
                </motion.div>

                <EnquiryForm />
            </div>
        </section>
    );
}
