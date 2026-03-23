"use client";

import { useEffect, useState } from "react";
import { Section } from "@/components/ui/Section";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Calendar, Tag, Loader2, FileText, PlayCircle, Headphones, BookOpen } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import contentService, { Post } from "@/services/contentService";

export default function RecentPosts() {
    const [articles, setArticles] = useState<Post[]>([]);
    const [media, setMedia] = useState<Post[]>([]);
    const [totalCount, setTotalCount] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchPosts() {
            try {
                const allPosts = await contentService.list();
                setTotalCount(allPosts.length);

                // Get 3 latest articles (TEXT)
                const recentArticles = allPosts
                    .filter(p => p.contentType === 'TEXT')
                    .sort((a, b) => new Date(b.dateCreatedLocal).getTime() - new Date(a.dateCreatedLocal).getTime())
                    .slice(0, 3);

                // Get 3 latest posts that are either AUDIO or VIDEO combined
                const recentMedia = allPosts
                    .filter(p => p.contentType === 'AUDIO' || p.contentType === 'VIDEO')
                    .sort((a, b) => new Date(b.dateCreatedLocal).getTime() - new Date(a.dateCreatedLocal).getTime())
                    .slice(0, 3);

                // Define gradients for consistent feel
                const gradients = [
                    "from-blue-500/10 to-cyan-500/10",
                    "from-purple-500/10 to-pink-500/10",
                    "from-orange-500/10 to-red-500/10",
                    "from-green-500/10 to-emerald-500/10",
                    "from-indigo-500/10 to-blue-500/10",
                    "from-teal-500/10 to-cyan-500/10",
                ];

                setArticles(recentArticles.map((p, i) => ({ ...p, gradient: gradients[i % gradients.length] })));
                setMedia(recentMedia.map((p, i) => ({ ...p, gradient: gradients[(i + 3) % gradients.length] })));

            } catch (error) {
                console.error("Failed to load posts:", error);
            } finally {
                setIsLoading(false);
            }
        }
        fetchPosts();
    }, []);

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'VIDEO': return <PlayCircle className="h-4 w-4" />;
            case 'AUDIO': return <Headphones className="h-4 w-4" />;
            default: return <FileText className="h-4 w-4" />;
        }
    };

    const getTypeLabel = (type: string) => {
        switch (type) {
            case 'VIDEO': return 'Video';
            case 'AUDIO': return 'Audio';
            default: return 'Article';
        }
    };

    const PostCard = ({ post, index }: { post: Post, index: number }) => (
        <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <Card className="flex flex-col h-full border-border/50 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 group overflow-hidden bg-card/50 backdrop-blur-sm">
                <div className={`h-1.5 bg-gradient-to-r ${post.gradient}`} />
                <CardHeader className="p-5 pb-2">
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                            <Tag className="h-2.5 w-2.5" />
                            <span className="text-[10px] font-bold uppercase tracking-wider">{post.category}</span>
                        </div>
                        <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-muted text-muted-foreground text-[9px] font-bold uppercase tracking-widest border border-border/50 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                            {getTypeIcon(post.contentType)}
                            {getTypeLabel(post.contentType)}
                        </div>
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                        {post.title}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-1.5 text-[10px] mt-1 opacity-70">
                        <Calendar className="h-2.5 w-2.5" />
                        {post.date}
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-5 pt-0 flex-grow">
                    <p className="text-muted-foreground text-xs line-clamp-2 leading-relaxed">{post.excerpt}</p>
                </CardContent>
                <CardFooter className="p-5 pt-0">
                    <Link
                        href={`/blog/${post.slug}`}
                        className="text-[11px] font-bold text-slate-400 group-hover:text-primary flex items-center gap-1.5 transition-all uppercase tracking-widest"
                    >
                        {post.contentType === 'TEXT' ? 'Read' : 'Play'}
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </Link>
                </CardFooter>
            </Card>
        </motion.div>
    );

    return (
        <Section className="bg-slate-50/50 dark:bg-muted/10 py-16">
            <div className="flex flex-col items-center text-center mb-12 gap-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest mb-3">
                        <BookOpen className="w-3.5 h-3.5" />
                        Learning Center
                    </div>
                    <h2 className="text-2xl md:text-5xl font-bold mb-3 tracking-tight text-center">
                        Knowledge & <span className="text-primary font-bold">Training Programs</span>
                    </h2>
                    <p className="text-muted-foreground max-w-xl text-sm md:text-base leading-relaxed mx-auto">
                        Access Market Information, Good Practices and Case Studies to help increase your chances for success.
                    </p>
                </motion.div>
            </div>

            <div className="container mx-auto max-w-6xl">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-20 gap-4">
                        <Loader2 className="h-8 w-8 text-primary animate-spin" />
                        <p className="text-muted-foreground animate-pulse">Fetching latest insights...</p>
                    </div>
                ) : totalCount > 0 ? (
                    <div className="space-y-12">
                        {/* Text Posts Section */}
                        {articles.length > 0 && (
                            <div>
                                <div className="flex flex-col items-center gap-4 mb-8">
                                    <h3 className="text-xl font-bold">Text</h3>
                                    <div className="h-px w-24 bg-gradient-to-r from-transparent via-border to-transparent" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {articles.map((post, index) => (
                                        <PostCard key={post.id} post={post} index={index} />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Audio/Video Section */}
                        {media.length > 0 && (
                            <div>
                                <div className="flex flex-col items-center gap-4 mb-8">
                                    <h3 className="text-xl font-bold">Audio/Video</h3>
                                    <div className="h-px w-24 bg-gradient-to-r from-transparent via-border to-transparent" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {media.map((post, index) => (
                                        <PostCard key={post.id} post={post} index={index} />
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <p className="text-muted-foreground">No recent posts found. Check back soon!</p>
                    </div>
                )}
            </div>


        </Section>
    );
}
