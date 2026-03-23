"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/label";
import { Loader2, Mail, Lock, Eye, EyeOff, LogIn, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import authService from "@/services/authService";
import { toast } from "sonner";
import Link from "next/link";

const loginSchema = z.object({
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(1, "Password is required"),
});

type LoginValues = z.infer<typeof loginSchema>;

interface LoginDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export default function LoginDialog({ open, onOpenChange }: LoginDialogProps) {
    const { login } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [loginError, setLoginError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm<LoginValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: { email: "", password: "" }
    });

    const onSubmit = async (data: LoginValues) => {
        setIsLoading(true);
        setLoginError(null);
        try {
            const response = await authService.login(data.email, data.password);
            login(response, data.email);
            toast.success("Welcome back!", {
                description: `Signed in as ${response.fullName}`,
            });
            onOpenChange(false);
            reset();
        } catch (error: any) {
            console.error("Login Error:", error);
            const message = error.response?.data?.message ||
                (error.response?.status === 401 ? "Invalid email or password" :
                    error.message === "Network Error" ? "Network error. Please check your connection." :
                        "An unexpected error occurred. Please try again.");

            setLoginError(message);
            toast.error("Login failed", {
                description: message,
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={(val) => {
            if (!isLoading) {
                onOpenChange(val);
                if (!val) {
                    reset();
                    setLoginError(null);
                }
            }
        }}>
            <DialogContent className="sm:max-w-[420px] rounded-[2rem] border-slate-200 dark:border-white/10 p-0 overflow-hidden bg-white/80 dark:bg-[#0c1120]/80 backdrop-blur-3xl shadow-2xl">
                {/* Visual Flair */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary animate-gradient-x" />
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-[80px] pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-accent/20 rounded-full blur-[80px] pointer-events-none" />

                <div className="relative p-8 md:p-10">
                    <DialogHeader className="mb-8">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 mx-auto sm:mx-0"
                        >
                            <LogIn className="w-8 h-8 text-primary" />
                        </motion.div>
                        <DialogTitle className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-center sm:text-left">
                            Welcome Back
                        </DialogTitle>
                        <p className="text-slate-500 dark:text-slate-400 mt-2 text-center sm:text-left">
                            Sign in to access your dashboard and tools.
                        </p>
                    </DialogHeader>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <AnimatePresence>
                            {loginError && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20 rounded-xl p-3 flex gap-2 items-start"
                                >
                                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                                    <p className="text-[13px] text-red-600 dark:text-red-400 font-medium">
                                        {loginError}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="space-y-2 group">
                            <Label
                                htmlFor="login-email"
                                className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2 px-1"
                            >
                                <Mail className="w-3.4 h-3.4" /> Email Address
                            </Label>
                            <div className="relative mt-1">
                                <Input
                                    id="login-email"
                                    type="email"
                                    placeholder="name@company.com"
                                    {...register("email")}
                                    className="h-12 px-4 rounded-xl border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/5 focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-300 dark:placeholder:text-slate-600"
                                    disabled={isLoading}
                                />
                            </div>
                            {errors.email && (
                                <motion.p
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="text-[11px] text-red-500 font-medium px-1"
                                >
                                    {errors.email.message}
                                </motion.p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between px-1">
                                <Label
                                    htmlFor="login-password"
                                    className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2"
                                >
                                    <Lock className="w-3.4 h-3.4" /> Password
                                </Label>
                                <Link
                                    href="/forgot-password"
                                    onClick={() => onOpenChange(false)}
                                    className="text-[11px] font-bold text-primary hover:text-primary/80 transition-colors"
                                >
                                    Forgot password?
                                </Link>
                            </div>
                            <div className="relative mt-1">
                                <Input
                                    id="login-password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    {...register("password")}
                                    className="h-12 px-4 pr-12 rounded-xl border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/5 focus:ring-2 focus:ring-primary/20 transition-all"
                                    disabled={isLoading}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                            {errors.password && (
                                <motion.p
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="text-[11px] text-red-500 font-medium px-1"
                                >
                                    {errors.password.message}
                                </motion.p>
                            )}
                        </div>

                        <Button
                            type="submit"
                            variant="primary"
                            className="w-full h-14 rounded-2xl shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all font-bold text-md mt-4 relative overflow-hidden group"
                            disabled={isLoading}
                        >
                            <AnimatePresence mode="wait">
                                {isLoading ? (
                                    <motion.div
                                        key="loading"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="flex items-center gap-2"
                                    >
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        <span>Signing in...</span>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="idle"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="flex items-center gap-2"
                                    >
                                        <span>Sign In</span>
                                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </Button>
                    </form>

                    {/* <div className="mt-10 text-center">
                        <p className="text-xs text-slate-500">
                            Don&apos;t have an account?{" "}
                            <Link href="/contact" onClick={() => onOpenChange(false)} className="text-primary font-bold hover:underline">
                                Request Access
                            </Link>
                        </p>
                    </div> */}
                </div>
            </DialogContent>
        </Dialog>
    );
}
