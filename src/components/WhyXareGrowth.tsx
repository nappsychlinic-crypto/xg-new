"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

export default function WhyXareGrowth() {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    return (
        <>
            <section className="pb-20 px-4 md:px-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="container mx-auto max-w-5xl"
                >
                    <div className="bg-gradient-to-r from-primary/10 via-background to-muted/20 border border-primary/20 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-primary/5">
                        <div className="text-center md:text-left space-y-2">
                            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-foreground bg-clip-text text-transparent">
                                Get your Readiness Score!
                            </h2>
                            <p className="text-muted-foreground text-sm md:text-base max-w-md">
                                Assess your readiness for international expansion and unlock growth opportunities.
                            </p>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                            <Button
                                onClick={() => setIsDialogOpen(true)}
                                variant="primary"
                                size="lg"
                                className="shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 px-10"
                            >
                                Start Assessment
                            </Button>
                            <p className="text-xs font-semibold text-primary uppercase tracking-widest">
                                Free Assessment
                            </p>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Contact Dialog - Placeholder for now */}
            {isDialogOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setIsDialogOpen(false)}>
                    <div className="bg-background p-8 rounded-lg max-w-md" onClick={(e) => e.stopPropagation()}>
                        <h3 className="text-2xl font-bold mb-4">Contact Us</h3>
                        <p className="text-muted-foreground mb-4">Contact form will be integrated with backend later.</p>
                        <Button onClick={() => setIsDialogOpen(false)}>Close</Button>
                    </div>
                </div>
            )}
        </>
    );
}
