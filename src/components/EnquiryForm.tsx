"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/label";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Select } from "@/components/ui/Select";
import { MultiSelect } from "@/components/ui/MultiSelect";
import { toast } from "sonner";
import { Loader2, CheckCircle2, Send, Mail, User, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import contactService from "@/services/contactService";
import {
    SERVICES_LIST,
    DELIVERY_PERIODS,
    TARGET_COUNTRIES,
    WORLD_COUNTRIES,
} from "@/config/constants";

// ─── Zod Schemas ──────────────────────────────────────────────────────────────

const step1Schema = z.object({
    services: z.array(z.string()).min(1, "Please select at least one service"),
    country: z.string().min(1, "Please select a target country/market"),
    deliveryPeriod: z.string().min(1, "Please select a delivery period"),
});

const step2Schema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Please enter a valid email address"),
    contactNumber: z.string().min(1, "Contact number is required"),
    currentCountry: z.string().min(1, "Please select your country"),
});

type Step1Values = z.infer<typeof step1Schema>;
type Step2Values = z.infer<typeof step2Schema>;

// Flatten options for custom Select
const countryOptions = TARGET_COUNTRIES.map((c) => ({ key: c.value, label: c.label }));
const worldCountryOptions = WORLD_COUNTRIES.map((c) => ({ key: c.value, label: c.label }));
const deliveryOptions = DELIVERY_PERIODS.map((d) => ({ key: d.value, label: d.label }));

// Map constants to MultiSelect format
const servicesGroups = SERVICES_LIST.map((group) => ({
    label: group.label,
    options: group.options.map((opt) => ({ label: opt.value, value: opt.value })),
}));

// ─── Main Component ───────────────────────────────────────────────────────────

export default function EnquiryForm() {
    const [step2Open, setStep2Open] = useState(false);
    const [step1Data, setStep1Data] = useState<Step1Values | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    // Step 1 form
    const {
        control: ctrl1,
        handleSubmit: handleSubmit1,
        formState: { errors: errors1 },
    } = useForm<Step1Values>({
        resolver: zodResolver(step1Schema),
        defaultValues: { services: [], country: "", deliveryPeriod: "" },
        mode: "onChange"
    });

    // Step 2 form
    const {
        register: register2,
        control: ctrl2,
        handleSubmit: handleSubmit2,
        formState: { errors: errors2 },
        reset: resetStep2,
    } = useForm<Step2Values>({
        resolver: zodResolver(step2Schema),
        defaultValues: { name: "", email: "", contactNumber: "", currentCountry: "" },
    });

    const onStep1Submit = (data: Step1Values) => {
        setStep1Data(data);
        setStep2Open(true);
    };

    const onStep2Submit = async (data: Step2Values) => {
        if (!step1Data) return;
        setIsSubmitting(true);
        try {
            await contactService.contactUs({
                services: step1Data.services,
                country: step1Data.country,
                deliveryPeriod: step1Data.deliveryPeriod,
                name: data.name,
                email: data.email,
                contactNumber: data.contactNumber,
                currentCountry: data.currentCountry,
            });
            setStep2Open(false);
            setSubmitted(true);
            resetStep2();
            toast.success("Query submitted successfully!");
        } catch {
            toast.error("Failed to submit. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="relative container mx-auto max-w-4xl">
            <AnimatePresence mode="wait">
                {submitted ? (
                    <motion.div 
                        key="success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-3xl p-12 text-center shadow-xl backdrop-blur-xl"
                    >
                        <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle2 className="w-10 h-10 text-green-500" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Thank You!</h3>
                        <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-sm mx-auto">
                            Your inquiry has been received. Our team will review your requirements and reach out within 24-48 hours.
                        </p>
                        <Button variant="outline" onClick={() => setSubmitted(false)} className="rounded-xl px-8 h-12">
                            Send Another Message
                        </Button>
                    </motion.div>
                ) : (
                    <motion.div
                        key="form"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="relative group"
                    >
                        {/* Card Glow Effect */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-primary/10 to-accent/10 rounded-[2rem] blur-2xl opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
                        
                        <form
                            onSubmit={handleSubmit1(onStep1Submit)}
                            className="relative bg-white dark:bg-[#0c1120] border border-slate-200 dark:border-white/10 rounded-[2rem] p-8 md:p-12 shadow-2xl backdrop-blur-xl space-y-10"
                        >
                            <div className="space-y-3">
                                <Label className="text-xs font-black uppercase tracking-[0.2em] text-primary px-1">
                                    I am looking for...
                                </Label>
                                <Controller
                                    name="services"
                                    control={ctrl1}
                                    render={({ field }) => (
                                        <MultiSelect
                                            groups={servicesGroups}
                                            selected={field.value}
                                            onChange={field.onChange}
                                            placeholder="Select the services you need"
                                        />
                                    )}
                                />
                                {errors1.services && (
                                    <p className="text-xs text-red-500 font-medium px-2">{errors1.services.message}</p>
                                )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                                <div className="space-y-2">
                                    <Controller
                                        name="country"
                                        control={ctrl1}
                                        render={({ field }) => (
                                            <Select
                                                label="Target Market"
                                                options={countryOptions}
                                                value={field.value}
                                                onValueChange={field.onChange}
                                                placeholder="Where do you want to expand?"
                                            />
                                        )}
                                    />
                                    {errors1.country && (
                                        <p className="text-xs text-red-500 font-medium px-2">{errors1.country.message}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Controller
                                        name="deliveryPeriod"
                                        control={ctrl1}
                                        render={({ field }) => (
                                            <Select
                                                label="Project Timeline"
                                                options={deliveryOptions}
                                                value={field.value}
                                                onValueChange={field.onChange}
                                                placeholder="When do you plan to start?"
                                            />
                                        )}
                                    />
                                    {errors1.deliveryPeriod && (
                                        <p className="text-xs text-red-500 font-medium px-2">{errors1.deliveryPeriod.message}</p>
                                    )}
                                </div>
                            </div>

                            <div className="text-center pt-4">
                                <Button 
                                    type="submit" 
                                    variant="primary" 
                                    size="lg" 
                                    className="h-14 px-12 rounded-2xl shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all font-bold group"
                                >
                                    Continue
                                    <Send className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                                </Button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Step 2 Dialog */}
            <Dialog open={step2Open} onOpenChange={setStep2Open}>
                <DialogContent className="sm:max-w-md rounded-3xl border-slate-200 dark:border-white/10 p-8 shadow-2xl backdrop-blur-2xl">
                    <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
                    
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Almost there!
                        </DialogTitle>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">
                            We just need a few details to get in touch.
                        </p>
                    </DialogHeader>

                    <form onSubmit={handleSubmit2(onStep2Submit)} className="space-y-5 mt-6 relative z-10">
                        <div className="space-y-1.5">
                            <Label htmlFor="c-name" className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-2">
                                <User className="w-3 h-3" /> Full Name
                            </Label>
                            <Input id="c-name" placeholder="John Doe" {...register2("name")} className="h-12 rounded-xl border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/5" />
                            {errors2.name && <p className="text-xs text-red-500 font-medium">{errors2.name.message}</p>}
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="c-email" className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-2">
                                <Mail className="w-3 h-3" /> Email Address
                            </Label>
                            <Input id="c-email" type="email" placeholder="john@company.com" {...register2("email")} className="h-12 rounded-xl border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/5" />
                            {errors2.email && <p className="text-xs text-red-500 font-medium">{errors2.email.message}</p>}
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="c-phone" className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-2">
                                <Phone className="w-3 h-3" /> Contact Number
                            </Label>
                            <Input id="c-phone" placeholder="+1 234 567 890" {...register2("contactNumber")} className="h-12 rounded-xl border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/5" />
                            {errors2.contactNumber && <p className="text-xs text-red-500 font-medium">{errors2.contactNumber.message}</p>}
                        </div>

                        <div className="space-y-1.5">
                            <Controller
                                name="currentCountry"
                                control={ctrl2}
                                render={({ field }) => (
                                    <Select
                                        label="Your Country"
                                        options={worldCountryOptions}
                                        value={field.value}
                                        onValueChange={field.onChange}
                                        placeholder="Where are you located?"
                                    />
                                )}
                            />
                            {errors2.currentCountry && <p className="text-xs text-red-500 font-medium">{errors2.currentCountry.message}</p>}
                        </div>

                        <Button
                            type="submit"
                            variant="primary"
                            className="w-full h-14 mt-4 rounded-xl shadow-lg shadow-primary/20 font-bold text-base"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                    Sending...
                                </>
                            ) : (
                                "Send Inquiry"
                            )}
                        </Button>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}
