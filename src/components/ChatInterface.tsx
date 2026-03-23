"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Paperclip, Mic, Search, MoreHorizontal, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

const PREDEFINED_PROMPTS = [
    "How do I expand my business to the UAE?",
    "What are the best industries for growth in 2026?",
    "Show me a market entry strategy for Southeast Asia.",
    "What are the regulatory requirements for SaaS in Europe?",
    "How can I optimize my global supply chain for cost?",
];

export default function ChatInterface() {
    const [inputValue, setInputValue] = useState("");
    const [showPrompts, setShowPrompts] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setShowPrompts(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handlePromptSelect = (prompt: string) => {
        setInputValue(prompt);
        setShowPrompts(false);
    };

    return (
        <div className="w-full max-w-4xl mx-auto px-4">
            <div className="relative group">
                <div className="relative flex flex-col p-4 bg-background border-2 border-slate-200 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all group-focus-within:border-primary group-focus-within:shadow-xl group-focus-within:shadow-primary/5 min-h-[160px]">
                    <textarea
                        placeholder="Ask anything ..."
                        className="w-full bg-transparent border-none focus:outline-none focus:ring-0 focus-visible:outline-none text-lg resize-none placeholder:text-slate-400 min-h-[80px]"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                    />

                    <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <button className="p-2 text-slate-400 hover:text-primary transition-colors rounded-full hover:bg-slate-50">
                                <Paperclip className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="flex items-center gap-4 relative" ref={dropdownRef}>
                            <button
                                onClick={() => setShowPrompts(!showPrompts)}
                                className={cn(
                                    "flex items-center gap-2 px-4 py-2 border rounded-full font-medium text-sm transition-all group/pill",
                                    showPrompts
                                        ? "border-primary bg-primary/5 text-primary shadow-sm"
                                        : "border-slate-200 text-slate-600 hover:border-primary/30 hover:bg-primary/5"
                                )}
                            >
                                <div className="p-1 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                                    <Search className="h-3.5 w-3.5 text-primary" />
                                </div>
                                Market Strategy
                                <ChevronDown className={cn("h-4 w-4 transition-transform duration-200", showPrompts && "rotate-180")} />
                            </button>

                            <AnimatePresence>
                                {showPrompts && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute bottom-full right-0 mb-3 w-72 bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden z-50 p-2"
                                    >
                                        <div className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 mb-1">
                                            Quick Prompts
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            {PREDEFINED_PROMPTS.map((prompt) => (
                                                <button
                                                    key={prompt}
                                                    onClick={() => handlePromptSelect(prompt)}
                                                    className="w-full text-left px-3 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-slate-50 hover:text-primary transition-all flex items-center justify-between group/item text-pretty"
                                                >
                                                    {prompt}
                                                    <div className="opacity-0 group-hover/item:opacity-100 transition-opacity">
                                                        <Search className="h-3 w-3 text-primary/50" />
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <button className="p-2 text-slate-400 hover:text-primary transition-colors rounded-full hover:bg-slate-50">
                                <Mic className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Growth AI Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mt-4 p-4 bg-slate-950 text-white rounded-2xl flex items-center justify-between relative overflow-hidden group/banner"
                >
                    <div className="flex items-center gap-3">
                        <div className="flex-shrink-0 bg-primary px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter">
                            New
                        </div>
                        <p className="text-sm font-medium leading-tight">
                            Enable <span className="text-primary font-bold">Xaregrowth Growth AI</span> to get personalized international expansion insights in minutes. Don&apos;t have the data handy? <span className="underline decoration-primary/50 underline-offset-4 cursor-pointer hover:text-primary transition-colors">See a sample strategy.</span>
                        </p>
                    </div>
                    <button className="text-white/50 hover:text-white transition-colors p-1">
                        <MoreHorizontal className="h-5 w-5" />
                    </button>

                    {/* Subtle glow effect */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[60px] -z-10 group-hover/banner:bg-primary/20 transition-colors" />
                </motion.div>
            </div>

            <div className="mt-12">
                <h3 className="text-[12px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6">Recent chats</h3>
                <div className="text-slate-500 font-medium">No recent chats</div>
            </div>
        </div>
    );
}
