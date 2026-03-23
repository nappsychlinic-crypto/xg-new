"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/label";
import { Mail, Loader2, ArrowLeft, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import authService from "@/services/authService";
import { toast } from "sonner";
import Link from "next/link";

const forgotSchema = z.object({
    email: z.string().email("Please enter a valid email address"),
});

type ForgotValues = z.infer<typeof forgotSchema>;

export default function ForgotPasswordPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgotValues>({
        resolver: zodResolver(forgotSchema),
    });

    const onSubmit = async (data: ForgotValues) => {
        setIsLoading(true);
        try {
            await authService.forgotPassword(data);
            setIsSubmitted(true);
            toast.success("Reset link sent!", {
                description: "Please check your email for instructions to reset your password.",
            });
        } catch (error: any) {
            toast.error("Error", {
                description: "Failed to send reset link. Please try again later.",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-20 relative overflow-hidden">
            {/* Background Blobs */}
            <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/10 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-accent/10 rounded-full blur-[100px] animate-pulse delay-1000" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-[480px] z-10"
            >
                <div className="bg-white/80 dark:bg-[#0c1120]/80 backdrop-blur-3xl border border-slate-200 dark:border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary via-accent to-primary" />
                    
                    <Link 
                        href="/" 
                        className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-primary transition-colors mb-10 group"
                    >
                        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                        BACK TO HOME
                    </Link>

                    <AnimatePresence mode="wait">
                        {!isSubmitted ? (
                            <motion.div
                                key="form"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                            >
                                <div className="mb-10">
                                    <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">
                                        Forgot Password?
                                    </h1>
                                    <p className="text-slate-500 dark:text-slate-400">
                                        Enter your email address and we&apos;ll send you a link to reset your password.
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                                    <div className="space-y-3">
                                        <Label 
                                            htmlFor="email" 
                                            className="text-[10px] font-black uppercase tracking-[0.2em] text-primary px-1"
                                        >
                                            Registered Email
                                        </Label>
                                        <div className="relative">
                                            <Input
                                                id="email"
                                                type="email"
                                                placeholder="name@company.com"
                                                {...register("email")}
                                                className="h-14 px-5 rounded-2xl border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 focus:ring-2 focus:ring-primary/20 transition-all text-lg"
                                                disabled={isLoading}
                                            />
                                            <Mail className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                        </div>
                                        {errors.email && (
                                            <p className="text-xs text-red-500 font-medium px-1">
                                                {errors.email.message}
                                            </p>
                                        )}
                                    </div>

                                    <Button
                                        type="submit"
                                        variant="primary"
                                        className="w-full h-16 rounded-2xl shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all font-bold text-lg group"
                                        disabled={isLoading}
                                    >
                                        {isLoading ? (
                                            <span className="flex items-center gap-2">
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                                Sending Link...
                                            </span>
                                        ) : (
                                            "Send Reset Link"
                                        )}
                                    </Button>
                                </form>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-6"
                            >
                                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
                                    <CheckCircle2 className="w-10 h-10 text-green-500" />
                                </div>
                                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                                    Email Sent!
                                </h2>
                                <p className="text-slate-500 dark:text-slate-400 mb-10 leading-relaxed">
                                    We&apos;ve sent a password reset link to your email address. Please follow the instructions to reset your password.
                                </p>
                                <Button
                                    asChild
                                    variant="primary"
                                    className="h-16 px-12 rounded-2xl font-bold shadow-xl shadow-primary/20"
                                >
                                    <Link href="/?login=true">Return to login</Link>
                                </Button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    );
}
