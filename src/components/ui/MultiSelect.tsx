"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronsUpDown, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";

export interface Option {
    label: string;
    value: string;
}

export interface Group {
    label: string;
    options: Option[];
}

interface MultiSelectProps {
    groups: Group[];
    selected: string[];
    onChange: (values: string[]) => void;
    placeholder?: string;
    className?: string;
}

export function MultiSelect({
    groups,
    selected,
    onChange,
    placeholder = "Select options...",
    className,
}: MultiSelectProps) {
    const [open, setOpen] = React.useState(false);

    const handleUnselect = (value: string) => {
        onChange(selected.filter((s) => s !== value));
    };

    const handleSelect = (value: string) => {
        if (selected.includes(value)) {
            onChange(selected.filter((s) => s !== value));
        } else {
            onChange([...selected, value]);
        }
    };

    // Flatten options for easy label lookup
    const allOptions = React.useMemo(() => 
        groups.flatMap(g => g.options),
    [groups]);

    return (
        <div className={cn("grid gap-2", className)}>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className={cn(
                            "w-full h-auto min-h-12 justify-between px-4 py-2 rounded-2xl border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 transition-all duration-300",
                            selected.length > 0 ? "h-auto" : "h-12"
                        )}
                    >
                        <div className="flex flex-wrap gap-1 items-center">
                            {selected.length > 0 ? (
                                selected.map((val) => {
                                    const option = allOptions.find(o => o.value === val);
                                    return (
                                        <Badge
                                            key={val}
                                            variant="secondary"
                                            className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors py-1 px-3 rounded-xl gap-1"
                                        >
                                            <span className="text-[11px] font-bold">{option?.label || val}</span>
                                            <X
                                                className="h-3 w-3 cursor-pointer hover:text-primary/60 transition-colors"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleUnselect(val);
                                                }}
                                            />
                                        </Badge>
                                    );
                                })
                            ) : (
                                <span className="text-slate-500 text-sm font-medium">{placeholder}</span>
                            )}
                        </div>
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50 text-primary" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0 rounded-2xl border-slate-200 dark:border-white/10 shadow-2xl overflow-hidden backdrop-blur-xl bg-white/90 dark:bg-[#0c1120]/90">
                    <Command 
                        className="bg-transparent"
                        filter={(value, search) => {
                            if (value.toLowerCase().includes(search.toLowerCase())) return 1;
                            return 0;
                        }}
                    >
                        <CommandInput placeholder="Search services..." className="h-12 border-none focus:ring-0" />
                        <CommandList className="max-h-[400px] scrollbar-hide py-2">
                            <CommandEmpty>No service found.</CommandEmpty>
                            {groups.map((group) => (
                                <CommandGroup 
                                    key={group.label} 
                                    heading={
                                        <div className="flex items-center gap-2 py-2 px-1">
                                            <div className="bg-primary text-white py-1.5 px-4 rounded-xl text-[10px] font-black uppercase tracking-[0.15em] shadow-lg shadow-primary/20">
                                                {group.label}
                                            </div>
                                            <div className="h-px flex-1 bg-gradient-to-r from-primary/20 to-transparent" />
                                        </div>
                                    }
                                    className="px-2"
                                >
                                    {group.options.map((option) => (
                                        <CommandItem
                                            key={option.value}
                                            onSelect={() => handleSelect(option.value)}
                                            className="rounded-xl py-3 px-4 mb-1 cursor-pointer hover:bg-primary/5 data-[selected=true]:bg-primary/10 transition-colors group"
                                        >
                                            <div className="flex items-center justify-between w-full">
                                                <span className={cn(
                                                    "text-sm font-medium transition-colors",
                                                    selected.includes(option.value) ? "text-primary font-bold" : "text-slate-600 dark:text-slate-400"
                                                )}>
                                                    {option.label}
                                                </span>
                                                {selected.includes(option.value) && (
                                                    <motion.div
                                                        initial={{ scale: 0 }}
                                                        animate={{ scale: 1 }}
                                                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                                                    >
                                                        <Check className="h-4 w-4 text-primary" />
                                                    </motion.div>
                                                )}
                                            </div>
                                        </CommandItem>
                                    ))}
                                </CommandGroup>
                            ))}
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
        </div>
    );
}
