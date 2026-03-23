"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { cn } from "@/lib/utils";
import { Loader2, Search, FilterX, ChevronLeft, ChevronRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import PostCard from "@/components/PostCard";
import contentService, { Post } from "@/services/contentService";
import {
    CONTENT_CATEGORIES,
    CONTENT_SUB_CATEGORIES,
    CONTENT_FORMATS,
    SUBSCRIPTION_TYPES
} from "@/config/constants";

const PAGE_SIZE = 9;

export default function KnowledgeCentrePage() {
    const [allPosts, setAllPosts] = useState<Post[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [filters, setFilters] = useState({
        subscriptionType: "ALL",
        category: "ALL",
        subCategory: "ALL",
        format: "ALL"
    });
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        async function loadPosts() {
            setIsLoading(true);
            const posts = await contentService.list();
            setAllPosts(posts);
            setIsLoading(false);
        }
        loadPosts();
    }, []);

    const filteredPosts = useMemo(() => {
        return allPosts.filter(post => {
            // Search term match
            const matchesSearch = searchTerm === "" ||
                post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                post.category.toLowerCase().includes(searchTerm.toLowerCase());

            if (!matchesSearch) return false;

            // Subscription type filter
            if (filters.subscriptionType !== "ALL") {
                const isPaid = post.isPaidContent || post.articleTypes?.includes("TRAINING_SESSION");
                if (filters.subscriptionType === "PAID" && !isPaid) return false;
                if (filters.subscriptionType === "FREE" && isPaid) return false;
            }

            // Category filter
            if (filters.category !== "ALL" && post.category !== filters.category) return false;

            // Sub category filter
            if (filters.subCategory !== "ALL" && !post.articleTypes?.includes(filters.subCategory)) return false;

            // Format filter
            if (filters.format !== "ALL" && post.contentType !== filters.format) return false;

            return true;
        });
    }, [allPosts, searchTerm, filters]);

    // Reset to first page when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, filters]);

    const paginatedPosts = useMemo(() => {
        const start = (currentPage - 1) * PAGE_SIZE;
        return filteredPosts.slice(start, start + PAGE_SIZE);
    }, [filteredPosts, currentPage]);

    const totalPages = Math.ceil(filteredPosts.length / PAGE_SIZE);

    const handleFilterChange = (key: keyof typeof filters, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const clearFilters = () => {
        setSearchTerm("");
        setFilters({
            subscriptionType: "ALL",
            category: "ALL",
            subCategory: "ALL",
            format: "ALL"
        });
    };

    return (
        <div className="min-h-screen bg-background">
            <PageHero
                title="Knowledge Centre"
                subtitle="Insights & Resources"
                description="Explore our latest analysis, guides, and resources to help you scale internationally."
            />

            <Section className="pb-24">
                {/* Filters Section */}
                <div className="mb-12 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
                        <div className="lg:col-span-1 space-y-3">
                            <label className="text-[11px] font-black uppercase tracking-[0.2em] text-primary px-1 block text-center">
                                Search Insights
                            </label>
                            <div className="relative group">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50 group-focus-within:text-primary transition-colors" />
                                <Input
                                    placeholder="Search by title or topic..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-11 h-11 bg-muted/30 border-border/40 hover:border-primary/40 focus:border-primary/50 transition-all rounded-xl text-xs"
                                />
                            </div>
                        </div>

                        <Select
                            label="Content Type"
                            options={SUBSCRIPTION_TYPES}
                            value={filters.subscriptionType}
                            onValueChange={(val) => handleFilterChange("subscriptionType", val)}
                        />

                        <Select
                            label="Main Category"
                            options={CONTENT_CATEGORIES}
                            value={filters.category}
                            onValueChange={(val) => handleFilterChange("category", val)}
                        />

                        <Select
                            label="Sub Category"
                            options={CONTENT_SUB_CATEGORIES}
                            value={filters.subCategory}
                            onValueChange={(val) => handleFilterChange("subCategory", val)}
                        />

                        <Select
                            label="Primary Format"
                            options={CONTENT_FORMATS}
                            value={filters.format}
                            onValueChange={(val) => handleFilterChange("format", val)}
                        />
                    </div>

                    {(searchTerm || Object.values(filters).some(v => v !== "ALL")) && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex justify-between items-center py-2 px-4 bg-primary/5 border border-primary/10 rounded-lg"
                        >
                            <span className="text-xs text-muted-foreground font-medium">
                                Showing <span className="text-primary font-bold">{filteredPosts.length}</span> results
                            </span>
                            <button
                                onClick={clearFilters}
                                className="flex items-center gap-2 text-xs font-bold text-primary hover:text-primary/80 transition-colors uppercase tracking-wider"
                            >
                                <FilterX className="h-4 w-4" />
                                Clear All Filters
                            </button>
                        </motion.div>
                    )}
                </div>

                {/* Content Grid */}
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-32 gap-6">
                        <div className="relative">
                            <Loader2 className="h-12 w-12 text-primary animate-spin" />
                            <div className="absolute inset-0 blur-xl bg-primary/20 animate-pulse rounded-full" />
                        </div>
                        <p className="text-muted-foreground font-medium animate-pulse tracking-wide uppercase text-xs">
                            Accessing knowledge base...
                        </p>
                    </div>
                ) : filteredPosts.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <AnimatePresence mode="popLayout">
                                {paginatedPosts.map((post, i) => (
                                    <PostCard
                                        key={post.id}
                                        post={post}
                                        index={i}
                                    />
                                ))}
                            </AnimatePresence>
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="mt-16 flex justify-center items-center gap-4">
                                <button
                                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                    disabled={currentPage === 1}
                                    className="p-2 rounded-xl bg-muted/50 border border-border/50 disabled:opacity-30 hover:bg-muted transition-colors"
                                >
                                    <ChevronLeft className="h-5 w-5" />
                                </button>

                                <div className="flex items-center gap-2">
                                    {Array.from({ length: totalPages }).map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setCurrentPage(i + 1)}
                                            className={cn(
                                                "w-10 h-10 rounded-xl text-xs font-bold transition-all duration-300 border",
                                                currentPage === i + 1
                                                    ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20 scale-110"
                                                    : "bg-muted/30 border-border/40 hover:border-primary/40 text-muted-foreground"
                                            )}
                                        >
                                            {i + 1}
                                        </button>
                                    ))}
                                </div>

                                <button
                                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                    disabled={currentPage === totalPages}
                                    className="p-2 rounded-xl bg-muted/50 border border-border/50 disabled:opacity-30 hover:bg-muted transition-colors"
                                >
                                    <ChevronRight className="h-5 w-5" />
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center py-32 text-center"
                    >
                        <div className="p-6 rounded-3xl bg-muted/20 border border-border/50 mb-6 group hover:border-primary/30 transition-colors">
                            <FilterX className="h-12 w-12 text-muted-foreground group-hover:text-primary transition-colors duration-500" />
                        </div>
                        <h3 className="text-2xl font-bold mb-2 tracking-tight">No Insights Found</h3>
                        <p className="text-muted-foreground max-w-sm mx-auto mb-8 text-sm leading-relaxed">
                            We couldn't find any posts matching your current filter criteria. Try adjusting your search or filters.
                        </p>
                        <button
                            onClick={clearFilters}
                            className="h-11 px-8 rounded-xl bg-primary text-primary-foreground font-bold text-xs uppercase tracking-widest hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-95"
                        >
                            Reset All Filters
                        </button>
                    </motion.div>
                )}
            </Section>
        </div>
    );
}
