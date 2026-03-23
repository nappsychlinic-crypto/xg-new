"use client";

import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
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
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/Select";
import { Loader2, Mail, User, Globe, CreditCard, Send, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { apiClient, API_ENDPOINTS } from "@/config/api";
import { toast } from "sonner";
import { WORLD_COUNTRIES } from "@/config/constants";

const subscriptionSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    country: z.string().min(1, "Please select a country"),
    plan: z.string().min(1, "Please select a plan"),
    comments: z.string().optional(),
});

type SubscriptionValues = z.infer<typeof subscriptionSchema>;

interface SubscriptionDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    initialPlan?: string;
}

const plans = [
    { key: "Free", label: "Free" },
    { key: "Starter", label: "Starter" },
    { key: "Basic", label: "Basic" },
    { key: "Advance", label: "Advance" },
    { key: "Pro", label: "Pro" },
];

const countryOptions = WORLD_COUNTRIES.map(c => ({
    key: c.value,
    label: c.label
}));

export default function SubscriptionDialog({ open, onOpenChange, initialPlan }: SubscriptionDialogProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
        reset,
        setValue
    } = useForm<SubscriptionValues>({
        resolver: zodResolver(subscriptionSchema),
        defaultValues: {
            name: "",
            email: "",
            country: "",
            plan: initialPlan || "",
            comments: "",
        }
    });

    useEffect(() => {
        if (initialPlan) {
            setValue("plan", initialPlan);
        }
    }, [initialPlan, setValue]);

    const onSubmit = async (data: SubscriptionValues) => {
        setIsLoading(true);
        try {
            await apiClient.post(API_ENDPOINTS.SUBSCRIBE, data);
            setIsSuccess(true);
            toast.success("Subscription request sent!", {
                description: "We'll get back to you shortly.",
            });
            setTimeout(() => {
                onOpenChange(false);
                reset();
                setIsSuccess(false);
            }, 3000);
        } catch (error: any) {
            console.error("Subscription Error:", error);
            const message = error.response?.data?.message || "Failed to submit subscription request. Please try again.";
            toast.error("Submission failed", {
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
                    setIsSuccess(false);
                }
            }
        }}>
            <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] border-slate-200 dark:border-white/10 p-0 overflow-hidden bg-white/90 dark:bg-[#0c1120]/90 backdrop-blur-3xl shadow-2xl">
                {/* Visual Flair */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary animate-gradient-x" />
                
                <AnimatePresence mode="wait">
                    {isSuccess ? (
                        <motion.div 
                            key="success"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="p-12 text-center flex flex-col items-center justify-center min-h-[400px]"
                        >
                            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6">
                                <CheckCircle2 className="w-10 h-10 text-green-500" />
                            </div>
                            <h3 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">Request Received!</h3>
                            <p className="text-slate-500 dark:text-slate-400">
                                Thank you for choosing XareGrowth. Our team will contact you shortly to complete your subscription.
                            </p>
                        </motion.div>
                    ) : (
                        <div className="relative p-8 md:p-10">
                            <DialogHeader className="mb-8">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
                                        <CreditCard className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <DialogTitle className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                                            Start Your Journey
                                        </DialogTitle>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                                            Select your plan and complete the form.
                                        </p>
                                    </div>
                                </div>
                            </DialogHeader>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-3">
                                        <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-primary px-1 block text-center">
                                            Full Name
                                        </Label>
                                        <Input
                                            placeholder="John Doe"
                                            {...register("name")}
                                            className="h-11 rounded-xl border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/5 focus:ring-2 focus:ring-primary/20 transition-all"
                                            disabled={isLoading}
                                        />
                                        {errors.name && <p className="text-[11px] text-red-500 font-medium px-1">{errors.name.message}</p>}
                                    </div>

                                    <div className="space-y-3">
                                        <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-primary px-1 block text-center">
                                            Email Address
                                        </Label>
                                        <Input
                                            type="email"
                                            placeholder="name@company.com"
                                            {...register("email")}
                                            className="h-11 rounded-xl border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/5 focus:ring-2 focus:ring-primary/20 transition-all"
                                            disabled={isLoading}
                                        />
                                        {errors.email && <p className="text-[11px] text-red-500 font-medium px-1">{errors.email.message}</p>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-2">
                                        <Controller
                                            name="country"
                                            control={control}
                                            render={({ field }) => (
                                                <Select
                                                    label="Country"
                                                    options={countryOptions}
                                                    value={field.value}
                                                    onValueChange={field.onChange}
                                                    placeholder="Select Country"
                                                    className="w-full"
                                                />
                                            )}
                                        />
                                        {errors.country && <p className="text-[11px] text-red-500 font-medium px-1">{errors.country.message}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <Controller
                                            name="plan"
                                            control={control}
                                            render={({ field }) => (
                                                <Select
                                                    label="Selected Plan"
                                                    options={plans}
                                                    value={field.value}
                                                    onValueChange={field.onChange}
                                                    placeholder="Select Plan"
                                                    className="w-full"
                                                />
                                            )}
                                        />
                                        {errors.plan && <p className="text-[11px] text-red-500 font-medium px-1">{errors.plan.message}</p>}
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-primary px-1 block text-center">
                                        Additional Comments
                                    </Label>
                                    <Textarea
                                        placeholder="Any specific requirements?"
                                        {...register("comments")}
                                        className="min-h-[100px] rounded-xl border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/5 focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                                        disabled={isLoading}
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    variant="primary"
                                    className="w-full h-14 rounded-2xl shadow-xl shadow-primary/10 hover:shadow-primary/20 font-bold transition-all mt-4 group"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin mr-2" />
                                            Processing...
                                        </>
                                    ) : (
                                        <>
                                            Confirm Subscription
                                            <Send className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                                        </>
                                    )}
                                </Button>
                                
                                <p className="text-[10px] text-center text-slate-400 font-medium mt-4">
                                    By clicking confirm, you agree to our Terms of Service and Privacy Policy.
                                </p>
                                </form>
                            </div>
                        )}
                    </AnimatePresence>
                </DialogContent>
            </Dialog>
        );
    }
