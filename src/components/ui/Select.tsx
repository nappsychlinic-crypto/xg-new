"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface SelectOption {
    key: string;
    label: string;
}

interface SelectProps {
    label?: string;
    options: SelectOption[];
    value: string;
    onValueChange: (value: string) => void;
    placeholder?: string;
    className?: string;
}

export function Select({
    label,
    options,
    value,
    onValueChange,
    placeholder = "Select an option",
    className
}: SelectProps) {
    const [isOpen, setIsOpen] = React.useState(false);
    const containerRef = React.useRef<HTMLDivElement>(null);

    const selectedOption = options.find(opt => opt.key === value);

    // Close when clicking outside
    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className={cn("space-y-3 flex-1 min-w-[200px]", className)} ref={containerRef}>
            {label && (
                <label className="text-xs font-black uppercase tracking-[0.2em] text-primary px-1 block">
                    {label}
                </label>
            )}
            <div className="relative">
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className={cn(
                        "w-full h-11 flex items-center justify-between px-4 py-2 text-xs font-medium transition-all duration-300",
                        "bg-muted/30 backdrop-blur-xl border border-border/40 rounded-xl hover:border-primary/40 hover:bg-muted/50",
                        "focus:ring-2 focus:ring-primary/20 outline-none text-foreground/90",
                        isOpen && "border-primary/50 ring-2 ring-primary/10 bg-muted/60 shadow-lg shadow-primary/5"
                    )}
                >
                    <span className={cn(!selectedOption && "text-muted-foreground font-normal")}>
                        {selectedOption ? selectedOption.label : placeholder}
                    </span>
                    <ChevronDown className={cn("h-4 w-4 text-muted-foreground/50 transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1)", isOpen && "rotate-180 text-primary")} />
                </button>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.98, filter: "blur(10px)" }}
                            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                            exit={{ opacity: 0, y: 10, scale: 0.98, filter: "blur(10px)" }}
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute z-[100] w-full mt-2 py-2 overflow-hidden bg-card/90 backdrop-blur-2xl border border-border/50 rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] ring-1 ring-white/5"
                        >
                            <div className="max-h-60 overflow-y-auto scrollbar-hide py-1">
                                {options.map((option) => (
                                    <button
                                        key={option.key}
                                        type="button"
                                        onClick={() => {
                                            onValueChange(option.key);
                                            setIsOpen(false);
                                        }}
                                        className={cn(
                                            "w-full flex items-center justify-between px-4 py-3 text-xs text-left transition-all duration-300",
                                            "hover:bg-primary/10 hover:text-primary",
                                            value === option.key ? "text-primary font-bold bg-primary/5" : "text-foreground/70 hover:text-foreground"
                                        )}
                                    >
                                        <span className="truncate mr-2 tracking-wide">{option.label}</span>
                                        {value === option.key && (
                                            <motion.div
                                                initial={{ scale: 0, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                            >
                                                <Check className="h-4 w-4" />
                                            </motion.div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
