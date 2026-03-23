"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/Card";
import { Calendar, Tag, FileText, PlayCircle, Headphones, Crown, GraduationCap, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Post } from "@/services/contentService";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface PostCardProps {
    post: Post;
    index: number;
    className?: string;
}

export default function PostCard({ post, index, className }: PostCardProps) {
    const { user, isAuthenticated } = useAuth();
    const router = useRouter();
    const isTraining = post.articleTypes?.includes("TRAINING_SESSION");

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

    // Define gradients for consistent feel
    const gradients = [
        "from-blue-500/10 to-cyan-500/10",
        "from-purple-500/10 to-pink-500/10",
        "from-orange-500/10 to-red-500/10",
        "from-green-500/10 to-emerald-500/10",
        "from-indigo-500/10 to-blue-500/10",
        "from-teal-500/10 to-cyan-500/10",
        "from-pink-500/10 to-rose-500/10",
        "from-amber-500/10 to-yellow-500/10",
        "from-lime-500/10 to-green-500/10",
    ];

    const gradient = post.gradient || gradients[index % gradients.length];

    const handleAccess = (e: React.MouseEvent) => {
        e.preventDefault();

        const roles = user?.roleList || [];
        
        // 1. Check Training Session Access
        if (isTraining) {
            const allowedTrainingRoles = [
                "ROLE_SUPER_ADMIN", "ROLE_TENANT_ADMIN", "ROLE_ADMIN", 
                "ROLE_LEVEL2", "ROLE_LEVEL3", "ROLE_ADVANCE", "ROLE_PRO", "ROLE_BUISNESS"
            ];
            const hasTrainingAccess = isAuthenticated && roles.some(role => allowedTrainingRoles.includes(role));
            
            if (!hasTrainingAccess) {
                toast.error("Subscription Required", {
                    description: "This content is available only to plan Advance and above. Please upgrade your plan to continue.",
                    action: !isAuthenticated ? {
                        label: "Login",
                        onClick: () => router.push("/?login=true")
                    } : undefined
                });
                return;
            }
        } 
        // 2. Check Paid Content Access
        else if (post.isPaidContent) {
            const allowedPaidRoles = [
                "ROLE_SUPER_ADMIN", "ROLE_TENANT_ADMIN", "ROLE_ADMIN", "ROLE_LEVEL2", "ROLE_LEVEL3",
                "ROLE_STARTER", "ROLE_BASIC", "ROLE_ADVANCE", "ROLE_PRO", "ROLE_BUISNESS"
            ];
            const hasPaidAccess = isAuthenticated && roles.some(role => allowedPaidRoles.includes(role));
            
            if (!hasPaidAccess) {
                toast.error("Subscription Required", {
                    description: "This content is available only to subscribers. Please upgrade your plan to continue.",
                    action: !isAuthenticated ? {
                        label: "Login",
                        onClick: () => router.push("/?login=true")
                    } : undefined
                });
                return;
            }
        }

        // Access granted for free content or if role check passed
        router.push(`/blog/${post.slug}`);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className={cn("h-full", className)}
        >
            <Card 
                onClick={handleAccess}
                className="flex flex-col h-full border-border/50 hover:border-primary/50 transition-all hover:shadow-xl hover:shadow-primary/10 group overflow-hidden bg-card/50 backdrop-blur-sm cursor-pointer"
            >
                <div className={cn("h-1.5 bg-gradient-to-r", gradient)} />
                <CardHeader className="relative pb-3">
                    <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/10">
                            <Tag className="h-3 w-3" />
                            <span className="text-[10px] font-bold uppercase tracking-wider">
                                {post.category.replace(/_/g, ' ')}
                            </span>
                        </div>
                        <div className="flex gap-2">
                            {post.isPaidContent ? (
                                <div className="relative group/badge">
                                    <motion.div
                                        animate={{
                                            opacity: [0.4, 0.7, 0.4],
                                            scale: [1, 1.1, 1]
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: "easeInOut"
                                        }}
                                        className="absolute inset-0 bg-yellow-400/30 blur-md rounded-full -z-10"
                                    />
                                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-br from-yellow-200 via-amber-400 to-amber-600 text-amber-950 border border-yellow-200/50 shadow-[0_2px_10px_rgba(217,119,6,0.3)] relative overflow-hidden">
                                        <motion.div
                                            animate={{
                                                scale: [1, 1.3, 1],
                                                rotate: [0, 5, -5, 0]
                                            }}
                                            transition={{
                                                duration: 1.5,
                                                repeat: Infinity,
                                                ease: "easeInOut"
                                            }}
                                            className="relative z-10"
                                        >
                                            <Crown className="h-3.5 w-3.5 fill-amber-900/20" />
                                        </motion.div>
                                        <span className="relative z-10 text-[10px] font-black uppercase tracking-wider">
                                            Premium
                                        </span>

                                        {/* Shimmer sweep */}
                                        <motion.div
                                            animate={{ x: ["-100%", "200%"] }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                ease: "linear",
                                                repeatDelay: 1
                                            }}
                                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 pointer-events-none"
                                        />
                                    </div>
                                </div>
                            ) : (
                                <div className="relative group/badge">
                                    <motion.div
                                        animate={{
                                            opacity: [0.2, 0.4, 0.2],
                                            scale: [1, 1.05, 1]
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: "easeInOut"
                                        }}
                                        className="absolute inset-0 bg-emerald-400/20 blur-md rounded-full -z-10"
                                    />
                                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shadow-sm">
                                        <motion.span
                                            animate={{
                                                scale: [1, 1.1, 1],
                                                opacity: [0.8, 1, 0.8]
                                            }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                ease: "easeInOut"
                                            }}
                                            className="text-[10px] font-black uppercase tracking-wider"
                                        >
                                            Free
                                        </motion.span>
                                    </div>
                                </div>
                            )}

                            {isTraining && (
                                <div className="relative group/badge">
                                    <motion.div
                                        animate={{
                                            opacity: [0.3, 0.6, 0.3],
                                            scale: [1, 1.05, 1]
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: "easeInOut"
                                        }}
                                        className="absolute inset-0 bg-blue-400/30 blur-md rounded-full -z-10"
                                    />

                                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-br from-blue-400 via-blue-600 to-indigo-700 text-white border border-blue-300/30 shadow-[0_2px_10px_rgba(37,99,235,0.3)] relative overflow-hidden">
                                        <motion.div
                                            animate={{
                                                scale: [1, 1.2, 1],
                                                rotate: [0, -5, 5, 0]
                                            }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                ease: "easeInOut"
                                            }}
                                            className="relative z-10"
                                        >
                                            <GraduationCap className="h-3.5 w-3.5 fill-white/20" />
                                        </motion.div>
                                        <motion.span
                                            animate={{
                                                scale: [1, 1.1, 1],
                                                opacity: [0.8, 1, 0.8]
                                            }}
                                            transition={{
                                                duration: 2.5,
                                                repeat: Infinity,
                                                ease: "easeInOut"
                                            }}
                                            className="relative z-10 text-[10px] font-black uppercase tracking-wider"
                                        >
                                            Training
                                        </motion.span>

                                        {/* Shimmer sweep */}
                                        <motion.div
                                            animate={{ x: ["-100%", "200%"] }}
                                            transition={{
                                                duration: 3,
                                                repeat: Infinity,
                                                ease: "linear",
                                                repeatDelay: 2
                                            }}
                                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 pointer-events-none"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-2 mb-2">
                        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-muted/50 text-muted-foreground text-[10px] font-bold uppercase tracking-widest border border-border/50 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                            {getTypeIcon(post.contentType)}
                            {getTypeLabel(post.contentType)}
                        </div>
                        <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                            <Calendar className="h-3 w-3" />
                            {post.date}
                        </div>
                    </div>

                    <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                        {post.title}
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow pt-0">
                    <p className="text-muted-foreground text-sm line-clamp-3 leading-relaxed">
                        {post.excerpt}
                    </p>
                </CardContent>
                <CardFooter className="pt-0 pb-6">
                    <div className="text-sm font-semibold text-foreground group-hover:text-primary flex items-center gap-2 transition-all group/link">
                        <span>{post.contentType === 'TEXT' ? 'Read Insight' : 'Explore Media'}</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1 text-primary" />
                    </div>
                </CardFooter>
            </Card>
        </motion.div>
    );
}
