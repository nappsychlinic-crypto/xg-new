"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/label";
import {
    ClipboardCheck,
    User,
    Mail,
    Phone,
    Globe,
    Briefcase,
    ArrowRight,
    CheckCircle2,
    AlertCircle,
    Loader2
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import auditService, { AuditQuestion, AuditAnswer } from "@/services/auditService";
import { toast } from "sonner";
import { WORLD_COUNTRIES } from "@/config/constants";
import { Select } from "@/components/ui/Select";

const SCORE_LABELS: Record<number, string> = {
    0: "Strongly Disagree",
    1: "Disagree",
    2: "Neutral",
    3: "Agree",
    4: "Strongly Agree",
    5: "Excellent / Fully Implemented"
};

export default function SelfAssessmentClient() {
    const { user } = useAuth();
    const [step, setStep] = useState<"contact" | "questions" | "success">("contact");
    const [questions, setQuestions] = useState<AuditQuestion[]>([]);
    const [answers, setAnswers] = useState<Record<string, number>>({});
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    // Contact Info State
    const [contactInfo, setContactInfo] = useState({
        firstName: "",
        lastName: "",
        title: "",
        email: "",
        contactNumber: "",
        country: ""
    });

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const data = await auditService.listQuestions();
                setQuestions(data);

                // If user is logged in, skip contact step
                if (user) {
                    const names = (user.fullName || "").trim().split(/\s+/);
                    setContactInfo({
                        firstName: names[0] || "",
                        lastName: names.length > 1 ? names.slice(1).join(" ") : "",
                        title: "",
                        email: user.email || "",
                        contactNumber: "",
                        country: ""
                    });
                    setStep("questions");
                }
            } catch (error) {
                toast.error("Failed to load assessment questions.");
            } finally {
                setLoading(false);
            }
        };
        fetchQuestions();
    }, [user]);

    const handleContactSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Basic validation
        if (!contactInfo.firstName || !contactInfo.lastName || !contactInfo.email || !contactInfo.country) {
            toast.error("Please fill in all required fields.");
            return;
        }
        setStep("questions");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleScoreChange = (questionId: string, score: number) => {
        setAnswers(prev => ({ ...prev, [questionId]: score }));
    };

    const handleSubmitAssessment = async () => {
        // Check if all questions are answered
        if (Object.keys(answers).length < questions.length) {
            toast.error("Please answer all questions before submitting.");
            return;
        }

        setSubmitting(true);
        try {
            const auditAnswers: AuditAnswer[] = Object.entries(answers).map(([id, score]) => ({
                questionId: id,
                score
            }));

            await auditService.submitQuestionnaire({
                ...contactInfo,
                answers: auditAnswers
            });

            setStep("success");
            window.scrollTo({ top: 0, behavior: "smooth" });
            toast.success("Assessment submitted successfully!");
        } catch (error) {
            toast.error("Failed to submit assessment. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
                <p className="text-muted-foreground animate-pulse font-medium">Preparing your assessment...</p>
            </div>
        );
    }

    // Group questions by category
    const categories = Array.from(new Set(questions.map(q => q.category)));

    return (
        <div className="max-w-4xl mx-auto py-12 px-4 relative">
            {/* Progress Header */}
            <div className="mb-12 text-center relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest mb-6 border border-primary/10">
                    <ClipboardCheck className="w-3 h-3" />
                    Self-Assessment Flow
                </div>

                <div className="flex items-center justify-center gap-4 mb-4">
                    <StepIndicator active={step === "contact"} completed={step === "questions" || step === "success"} label="Contact" />
                    <div className="w-12 h-px bg-border/50" />
                    <StepIndicator active={step === "questions"} completed={step === "success"} label="Assessment" />
                    <div className="w-12 h-px bg-border/50" />
                    <StepIndicator active={step === "success"} completed={false} label="Results" />
                </div>
            </div>

            <AnimatePresence mode="wait">
                {step === "contact" && (
                    <motion.div
                        key="contact-step"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="bg-card/50 backdrop-blur-xl border border-border/50 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative"
                    >
                        {/* Visual flair */}
                        <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                            <User className="w-32 h-32" />
                        </div>

                        <div className="mb-10">
                            <h2 className="text-3xl font-bold tracking-tight mb-3">Begin Your Journey</h2>
                            <p className="text-muted-foreground">Please provide your details so we can share the assessment findings with you.</p>
                        </div>

                        <form onSubmit={handleContactSubmit} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <FormGroup label="First Name" icon={User} required>
                                    <Input
                                        placeholder="Enter your first name"
                                        value={contactInfo.firstName}
                                        onChange={e => setContactInfo(prev => ({ ...prev, firstName: e.target.value }))}
                                        required
                                    />
                                </FormGroup>
                                <FormGroup label="Last Name" icon={User} required>
                                    <Input
                                        placeholder="Enter your last name"
                                        value={contactInfo.lastName}
                                        onChange={e => setContactInfo(prev => ({ ...prev, lastName: e.target.value }))}
                                        required
                                    />
                                </FormGroup>
                                <FormGroup label="Professional Title" icon={Briefcase} required>
                                    <Input
                                        placeholder="e.g. Export Manager"
                                        value={contactInfo.title}
                                        onChange={e => setContactInfo(prev => ({ ...prev, title: e.target.value }))}
                                        required
                                    />
                                </FormGroup>
                                <FormGroup label="Email Address" icon={Mail} required>
                                    <Input
                                        type="email"
                                        placeholder="your@email.com"
                                        value={contactInfo.email}
                                        onChange={e => setContactInfo(prev => ({ ...prev, email: e.target.value }))}
                                        required
                                    />
                                </FormGroup>
                                <FormGroup label="Contact Number" icon={Phone}>
                                    <Input
                                        placeholder="+1 (555) 000-0000"
                                        value={contactInfo.contactNumber}
                                        onChange={e => setContactInfo(prev => ({ ...prev, contactNumber: e.target.value }))}
                                    />
                                </FormGroup>
                                <div className="space-y-3">
                                    <Label className="text-[12px] font-black uppercase tracking-widest text-primary flex items-center gap-2 px-1">
                                        <Globe className="w-3.5 h-3.5" /> Country
                                    </Label>
                                    <Select
                                        value={contactInfo.country}
                                        onValueChange={val => setContactInfo(prev => ({ ...prev, country: val }))}
                                        options={WORLD_COUNTRIES.map(c => ({ key: c.value, label: c.label }))}
                                        placeholder="Select your country"
                                    />
                                </div>
                            </div>

                            <Button
                                type="submit"
                                variant="primary"
                                className="w-full h-14 rounded-2xl shadow-xl shadow-primary/20 flex items-center justify-center gap-2 group"
                            >
                                Continue to Assessment
                                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                            </Button>
                        </form>
                    </motion.div>
                )}

                {step === "questions" && (
                    <motion.div
                        key="questions-step"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-12"
                    >
                        <div className="bg-primary/5 border border-primary/10 rounded-3xl p-8 mb-8 text-center">
                            <h2 className="text-2xl font-bold mb-3 tracking-tight">Export Readiness Questionnaire</h2>
                            <p className="text-muted-foreground text-sm max-w-2xl mx-auto leading-relaxed">
                                Please rate each statement below based on your current business capabilities.
                                <span className="block mt-2 font-medium text-primary uppercase text-[10px] tracking-widest">
                                    0 = Strongly Disagree | 5 = Strongly Agree / Fully Implemented
                                </span>
                            </p>
                        </div>

                        {categories.map((category) => (
                            <div key={category} className="space-y-6">
                                <h3 className="text-xl font-bold text-primary flex items-center gap-3">
                                    <span className="w-2 h-8 bg-primary rounded-full" />
                                    {category}
                                </h3>

                                <div className="space-y-4">
                                    {questions.filter(q => q.category === category).map((q, idx) => (
                                        <div
                                            key={q.uniqueId}
                                            className="bg-white dark:bg-slate-900/50 border border-border/50 rounded-2xl p-6 md:p-8 hover:border-primary/30 transition-colors group shadow-sm"
                                        >
                                            <div className="flex flex-col md:flex-row md:items-start gap-6">
                                                <div className="flex-1">
                                                    <div className="text-[10px] font-bold text-muted-foreground mb-2 flex items-center gap-2">
                                                        <span className="w-5 h-5 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-400">
                                                            {idx + 1}
                                                        </span>
                                                        Statement
                                                    </div>
                                                    <p className="text-lg font-medium leading-relaxed">{q.question}</p>
                                                    {q.description && (
                                                        <p className="text-sm text-muted-foreground mt-2 italic">{q.description}</p>
                                                    )}
                                                </div>

                                                <div className="flex flex-col gap-3 shrink-0">
                                                    <div className="flex items-center justify-between md:justify-center gap-1">
                                                        {[0, 1, 2, 3, 4, 5].map((score) => (
                                                            <button
                                                                key={score}
                                                                type="button"
                                                                onClick={() => handleScoreChange(q.uniqueId, score)}
                                                                className={`w-10 h-10 md:w-12 md:h-12 rounded-xl border flex flex-col items-center justify-center transition-all duration-300 relative
                                                                    ${answers[q.uniqueId] === score
                                                                        ? "bg-primary border-primary text-white shadow-lg shadow-primary/30 scale-110 z-10"
                                                                        : "bg-muted/30 border-border/50 text-muted-foreground hover:border-primary/50 hover:bg-primary/5"}`}
                                                            >
                                                                <span className="text-xs font-black">{score}</span>
                                                            </button>
                                                        ))}
                                                    </div>
                                                    <div className="text-center">
                                                        <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full
                                                            ${answers[q.uniqueId] !== undefined ? "text-primary bg-primary/10" : "text-slate-300"}
                                                        `}>
                                                            {answers[q.uniqueId] !== undefined ? SCORE_LABELS[answers[q.uniqueId]] : "Select rating"}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}

                        <div className="pt-8 flex flex-col items-center gap-6">
                            {(Object.keys(answers).length < questions.length) && (
                                <div className="flex items-center gap-2 text-amber-600 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
                                    <AlertCircle className="w-4 h-4" />
                                    {questions.length - Object.keys(answers).length} questions remaining
                                </div>
                            )}

                            <Button
                                onClick={handleSubmitAssessment}
                                disabled={submitting || Object.keys(answers).length < questions.length}
                                variant="primary"
                                className="w-full md:w-auto px-16 h-16 rounded-2xl shadow-2xl shadow-primary/20 relative overflow-hidden group"
                            >
                                <AnimatePresence mode="wait">
                                    {submitting ? (
                                        <motion.div
                                            key="submitting"
                                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                            className="flex items-center gap-2"
                                        >
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Submitting...
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="idle"
                                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                            className="flex items-center gap-2"
                                        >
                                            Complete Assessment
                                            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </Button>
                        </div>
                    </motion.div>
                )}

                {step === "success" && (
                    <motion.div
                        key="success-step"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-20 bg-card/50 backdrop-blur-xl border border-border/50 rounded-[3rem] p-12 shadow-2xl relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent pointer-events-none" />

                        <div className="relative z-10 space-y-8">
                            <div className="w-24 h-24 bg-green-500/10 rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-xl shadow-green-500/5">
                                <CheckCircle2 className="w-12 h-12 text-green-500" />
                            </div>

                            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Assessment Complete!</h2>

                            <div className="max-w-md mx-auto space-y-4">
                                <p className="text-xl text-foreground font-medium italic">
                                    "Your responses have been recorded successfully."
                                </p>
                                <p className="text-muted-foreground leading-relaxed">
                                    We will analyze your inputs and share the personalized findings and growth strategy with you via email shortly.
                                </p>
                            </div>

                            <div className="pt-8">
                                <Button
                                    onClick={() => window.location.href = '/'}
                                    variant="outline"
                                    className="rounded-2xl px-12 h-14 font-bold border-border/50 hover:bg-primary/5 hover:border-primary/30"
                                >
                                    Return to Home
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function StepIndicator({ active, completed, label }: { active: boolean, completed: boolean, label: string }) {
    return (
        <div className="flex flex-col items-center gap-2">
            <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-500
                ${active ? "border-primary bg-primary text-white scale-110 shadow-lg shadow-primary/20" :
                    completed ? "border-primary bg-primary/10 text-primary" :
                        "border-border bg-muted/30 text-muted-foreground/50"}`}
            >
                {completed ? <CheckCircle2 className="w-5 h-5" /> :
                    active ? <span className="text-xs font-black">!</span> :
                        <div className="w-1.5 h-1.5 rounded-full bg-current" />}
            </div>
            <span className={`text-[10px] font-black uppercase tracking-widest transition-colors
                ${active ? "text-primary" : "text-muted-foreground/40"}`}>
                {label}
            </span>
        </div>
    );
}

function FormGroup({ label, icon: Icon, children, required }: { label: string, icon: any, children: React.ReactNode, required?: boolean }) {
    return (
        <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2 px-1">
                <Icon className="w-3.5 h-3.5" /> {label} {required && <span className="text-primary">*</span>}
            </Label>
            {children}
        </div>
    );
}
