"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Calendar, Tag, ChevronLeft, PlayCircle, Headphones, Share2, Send } from "lucide-react";
import { useRouter } from "next/navigation";
import BlogContent from "@/components/BlogContent";
import { Post } from "@/services/contentService";
import { toast } from "sonner";

import EnquiryForm from "./EnquiryForm";

interface BlogDetailClientProps {
    post: Post;
}

export default function BlogDetailClient({ post }: BlogDetailClientProps) {
    const router = useRouter();

    const getYouTubeEmbedUrl = (url: string) => {
        try {
            const urlObj = new URL(url);
            if (urlObj.hostname === 'www.youtube.com' && urlObj.searchParams.has('v')) {
                return `https://www.youtube.com/embed/${urlObj.searchParams.get('v')}`;
            }
            if (urlObj.hostname === 'youtu.be') {
                return `https://www.youtube.com/embed${urlObj.pathname}`;
            }
            return url;
        } catch (e) {
            return url;
        }
    };

    const getSpotifyEmbedUrl = (url: string) => {
        try {
            const urlObj = new URL(url);
            if (urlObj.hostname === 'open.spotify.com') {
                const [, type, id] = urlObj.pathname.split('/');
                return `https://open.spotify.com/embed/${type}/${id}`;
            }
            return url;
        } catch (e) {
            return url;
        }
    };

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: post.title,
                text: post.excerpt,
                url: window.location.href,
            }).catch(() => {
                copyToClipboard();
            });
        } else {
            copyToClipboard();
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(window.location.href);
        toast.success("Link copied to clipboard!");
    };

    return (
        <div className="min-h-screen bg-background pb-32">
            {/* Post Hero */}
            <Section className="pt-32 pb-20 relative overflow-hidden border-b border-border/40 bg-muted/10">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px]" />
                    <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px]" />
                </div>

                <div className="max-w-4xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        <div className="flex flex-wrap items-center gap-3">
                            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/10">
                                <Tag className="h-3 w-3" />
                                <span className="text-[10px] font-bold uppercase tracking-wider">
                                    {(post.category || 'GENERAL').replace(/_/g, ' ')}
                                </span>
                            </div>
                            <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-muted/50 text-muted-foreground text-[10px] font-bold uppercase tracking-widest border border-border/50">
                                {post.contentType === 'VIDEO' ? <PlayCircle className="h-3.5 w-3.5" /> : 
                                 post.contentType === 'AUDIO' ? <Headphones className="h-3.5 w-3.5" /> : 
                                 <Calendar className="h-3.5 w-3.5" />}
                                {post.contentType}
                            </div>
                            <div className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider ml-auto flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                Published on {post.date}
                            </div>
                        </div>

                        <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1]">
                            {post.title}
                        </h1>

                        <div className="flex items-center justify-between pt-4">
                            <Button 
                                variant="ghost" 
                                size="sm" 
                                onClick={() => router.back()}
                                className="rounded-xl hover:bg-primary/5 text-muted-foreground hover:text-primary transition-colors pl-0"
                            >
                                <ChevronLeft className="mr-2 h-4 w-4" />
                                Back to Knowledge Centre
                            </Button>
                            
                            <Button 
                                variant="outline" 
                                size="icon" 
                                onClick={handleShare}
                                className="rounded-xl border-border/40 hover:border-primary/40 hover:bg-primary/5"
                            >
                                <Share2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </Section>

            {/* Post Content */}
            <Section className="py-20 border-b border-border/10">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        {post.contentType === 'TEXT' && (
                            <BlogContent content={post.content} />
                        )}

                        {(post.contentType === 'VIDEO' || post.contentType === 'AUDIO') && (
                            <div className="space-y-12">
                                {post.seoText && (
                                    <div className="p-8 rounded-3xl bg-muted/30 border border-border/40 relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                            {post.contentType === 'VIDEO' ? <PlayCircle className="h-24 w-24" /> : <Headphones className="h-24 w-24" />}
                                        </div>
                                        <h3 className="text-xl font-semibold relative z-10 leading-relaxed italic text-foreground/80">
                                            "{post.seoText}"
                                        </h3>
                                    </div>
                                )}

                                <div className="relative aspect-video rounded-3xl overflow-hidden border border-border/50 shadow-2xl shadow-primary/10 group bg-black/10">
                                    <iframe
                                        className="absolute inset-0 w-full h-full z-20"
                                        src={post.contentType === 'VIDEO' ? getYouTubeEmbedUrl(post.content) : getSpotifyEmbedUrl(post.content)}
                                        title={post.title}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                </div>

                                {post.content && !post.content.startsWith('http') && (
                                    <div className="pt-12 border-t border-border/40">
                                        <BlogContent content={post.content} />
                                    </div>
                                )}
                            </div>
                        )}
                    </motion.div>
                </div>
            </Section>

            {/* Reusable Enquiry Form Section */}
            <Section className="py-24 relative bg-muted/5">
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
                
                <div className="max-w-4xl mx-auto relative z-10">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest mb-4">
                            <Send className="w-3 h-3" />
                            Submit Enquiry
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">
                            Have Questions? <span className="text-primary">Contact us now!</span>
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 text-lg">
                            Tell us about your expansion goals and we&apos;ll match you with the right expertise.
                        </p>
                    </motion.div>

                    <EnquiryForm />
                </div>
            </Section>
        </div>
    );
}
