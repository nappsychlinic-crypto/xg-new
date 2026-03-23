"use client";

import { useState, use } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/label";
import { Lock, Loader2, CheckCircle2, Eye, EyeOff, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import authService from "@/services/authService";
import { toast } from "sonner";
import Link from "next/link";
import { useRouter } from "next/navigation";

const resetSchema = z.object({
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
});

type ResetValues = z.infer<typeof resetSchema>;

export default function ResetPasswordPage({ params }: { params: Promise<{ token: string }> }) {
    const { token } = use(params);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ResetValues>({
        resolver: zodResolver(resetSchema),
    });

    const onSubmit = async (data: ResetValues) => {
        setIsLoading(true);
        try {
            const result = await authService.resetPassword({
                token,
                password: data.password,
                confirmPassword: data.confirmPassword,
            });

            if (result.responseStatus === "SUCCESS") {
                setIsSuccess(true);
                toast.success("Password reset successful!");
            } else {
                toast.error("Error", {
                    description: result.message || "Failed to reset password. The link may have expired.",
                });
            }
        } catch (error: any) {
            toast.error("Error", {
                description: "Something went wrong. Please try again later.",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-20 relative overflow-hidden">
            {/* Background Flair */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/3" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-[500px] z-10"
            >
                <div className="bg-white/70 dark:bg-[#0c1120]/70 backdrop-blur-3xl border border-slate-200 dark:border-white/10 rounded-[3rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-accent" />

                    <AnimatePresence mode="wait">
                        {!isSuccess ? (
                            <motion.div
                                key="reset-form"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <div className="mb-10 text-center">
                                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                        <Lock className="w-8 h-8 text-primary" />
                                    </div>
                                    <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">
                                        Reset Password
                                    </h1>
                                    <p className="text-slate-500 dark:text-slate-400">
                                        Please enter your new password below.
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                    <div className="space-y-2">
                                        <Label 
                                            htmlFor="password" 
                                            className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2 px-1"
                                        >
                                            New Password
                                        </Label>
                                        <div className="relative mt-1">
                                            <Input
                                                id="password"
                                                type={showPassword ? "text" : "password"}
                                                placeholder="••••••••"
                                                {...register("password")}
                                                className="h-14 px-5 pr-12 rounded-2xl border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5 focus:ring-2 focus:ring-primary/20 transition-all text-lg"
                                                disabled={isLoading}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors"
                                            >
                                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                            </button>
                                        </div>
                                        {errors.password && (
                                            <p className="text-xs text-red-500 font-medium px-1">
                                                {errors.password.message}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label 
                                            htmlFor="confirmPassword" 
                                            className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2 px-1"
                                        >
                                            Confirm Password
                                        </Label>
                                        <Input
                                            id="confirmPassword"
                                            type="password"
                                            placeholder="••••••••"
                                            {...register("confirmPassword")}
                                            className="h-14 px-5 rounded-2xl border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5 focus:ring-2 focus:ring-primary/20 transition-all text-lg"
                                            disabled={isLoading}
                                        />
                                        {errors.confirmPassword && (
                                            <p className="text-xs text-red-500 font-medium px-1">
                                                {errors.confirmPassword.message}
                                            </p>
                                        )}
                                    </div>

                                    <Button
                                        type="submit"
                                        variant="primary"
                                        className="w-full h-16 rounded-2xl shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all font-bold text-lg mt-4"
                                        disabled={isLoading}
                                    >
                                        {isLoading ? (
                                            <span className="flex items-center gap-2">
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                                Resetting...
                                            </span>
                                        ) : (
                                            "Update Password"
                                        )}
                                    </Button>
                                </form>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="reset-success"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-6"
                            >
                                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
                                    <CheckCircle2 className="w-10 h-10 text-green-500" />
                                </div>
                                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                                    Success!
                                </h2>
                                <p className="text-slate-500 dark:text-slate-400 mb-10 leading-relaxed text-lg">
                                    Your password has been updated. You can now sign in with your new credentials.
                                </p>
                                <Button
                                    asChild
                                    variant="primary"
                                    className="h-16 px-12 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 group"
                                >
                                    <Link href="/?login=true" className="flex items-center gap-2">
                                        Continue to Sign In
                                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                </Button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    );
}
