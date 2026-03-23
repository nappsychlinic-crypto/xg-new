"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
    Radar, 
    RadarChart, 
    PolarGrid, 
    PolarAngleAxis, 
    PolarRadiusAxis, 
    ResponsiveContainer,
    Tooltip
} from "recharts";
import { 
    Trophy, 
    Target, 
    Lightbulb, 
    ArrowRight, 
    TrendingUp, 
    AlertCircle,
    CheckCircle2,
    Loader2
} from "lucide-react";
import auditService, { AuditQuestion, AuditAnswer } from "@/services/auditService";
import { AUDIT_DATA } from "@/config/auditData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/Button";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { EnquiryDialog } from "@/components/enquiry/EnquiryDialog";

interface AuditResultClientProps {
    id: string;
}

export default function AuditResultClient({ id }: AuditResultClientProps) {
    const { isAuthenticated } = useAuth();
    const [loading, setLoading] = useState(true);
    const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
    const [data, setData] = useState<{
        questions: AuditQuestion[];
        answers: { questionId: string; score: number }[];
    } | null>(null);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const [questions, answerResponse] = await Promise.all([
                    auditService.listQuestions(),
                    auditService.getAnswer(id)
                ]);
                setData({
                    questions,
                    answers: answerResponse.answers
                });
            } catch (error) {
                toast.error("Failed to load your assessment results.");
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchResults();
    }, [id]);

    const chartData = useMemo(() => {
        if (!data) return [];

        const categoryMap: Record<string, { total: number; count: number }> = {};
        
        data.questions.forEach((q: AuditQuestion) => {
            const answer = data.answers.find((a: { questionId: string; score: number }) => a.questionId === q.uniqueId);
            const score = answer ? answer.score : 0;
            
            if (!categoryMap[q.category]) {
                categoryMap[q.category] = { total: 0, count: 0 };
            }
            categoryMap[q.category].total += score;
            categoryMap[q.category].count += 1;
        });

        return Object.entries(categoryMap).map(([category, { total, count }]) => ({
            category,
            score: Number((total / count).toFixed(2)),
            fullMark: 5
        }));
    }, [data]);

    const overallScore = useMemo(() => {
        if (chartData.length === 0) return "0.0";
        const sum = chartData.reduce((acc: number, curr: { score: number }) => acc + curr.score, 0);
        return (sum / chartData.length).toFixed(1);
    }, [chartData]);

    if (loading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
                <p className="text-muted-foreground animate-pulse font-medium">Analyzing your readiness...</p>
            </div>
        );
    }

    if (!data || chartData.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                <AlertCircle className="w-16 h-16 text-muted-foreground mb-4" />
                <h2 className="text-2xl font-bold mb-2">No results found</h2>
                <p className="text-muted-foreground mb-8">We couldn't find the assessment details for this ID.</p>
                <Button onClick={() => window.location.href = '/self-assessment'} variant="primary">
                    Take Assessment
                </Button>
            </div>
        );
    }

    return (
        <div className="max-w-screen-2xl mx-auto space-y-16 pb-20 px-8">
            {/* Header / Hero Section */}
            <section className="text-center space-y-6 relative">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest border border-primary/10"
                >
                    <Trophy className="w-3 h-3" />
                    Success Strategy
                </motion.div>
                
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl md:text-6xl font-bold tracking-tight text-foreground"
                >
                    Your Export <span className="text-primary">Readiness Profile</span>
                </motion.h1>
                
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed"
                >
                    Based on your responses, we've analyzed your current capabilities and identified key areas for acceleration.
                </motion.p>

                {/* Score Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
                    className="flex flex-col items-center mt-12"
                >
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-primary/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
                        <div className="relative w-40 h-40 md:w-56 md:h-56 rounded-full bg-white dark:bg-slate-900 border-8 border-primary/10 flex flex-col items-center justify-center shadow-2xl transition-transform duration-700 hover:scale-105">
                            <span className="text-4xl md:text-6xl font-black text-primary drop-shadow-sm">{overallScore}</span>
                            <span className="text-[10px] md:text-[12px] font-bold text-muted-foreground uppercase tracking-[0.2em] mt-1">Overall Score</span>
                            
                            {/* Inner Ring Glow */}
                            <div className="absolute inset-2 rounded-full border border-primary/5 pointer-events-none" />
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Main Insights Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-16 items-center">
                {/* Radar Chart Section */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-white/50 dark:bg-slate-900/30 backdrop-blur-3xl border border-border/50 rounded-[3rem] p-4 md:p-8 shadow-2xl h-[500px] md:h-[600px]"
                >
                    <div className="h-full w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="75%" data={chartData} margin={{ top: 20, right: 60, bottom: 20, left: 60 }}>
                                <PolarGrid stroke="#94a3b8" strokeOpacity={0.4} />
                                <PolarAngleAxis 
                                    dataKey="category" 
                                    tick={(props) => {
                                        const { payload, x, y, cx, cy, ...rest } = props;
                                        const isLeft = x < cx;
                                        const isRight = x > cx;
                                        const isTop = y < cy;
                                        const isBottom = y > cy;
                                        
                                        return (
                                            <text
                                                {...rest}
                                                x={x}
                                                y={y}
                                                textAnchor={isLeft ? "end" : isRight ? "start" : "middle"}
                                                dominantBaseline={isTop ? "auto" : isBottom ? "hanging" : "central"}
                                                className="fill-slate-500 font-bold text-[10px]"
                                            >
                                                {payload.value}
                                            </text>
                                        );
                                    }}
                                />
                                <PolarRadiusAxis 
                                    angle={30} 
                                    domain={[0, 5]} 
                                    tick={{ fill: "#64748b", fontSize: 10 }}
                                    axisLine={false}
                                />
                                <Radar
                                    name="Score"
                                    dataKey="score"
                                    stroke="#1e40af"
                                    strokeWidth={3}
                                    fill="#3b82f6"
                                    fillOpacity={0.6}
                                />
                                <Tooltip 
                                    formatter={(value: number) => [value.toFixed(2), "Score"]}
                                    contentStyle={{ 
                                        borderRadius: '16px', 
                                        border: 'none', 
                                        boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                                        backgroundColor: 'rgba(255, 255, 255, 0.9)'
                                    }} 
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Performance Summary Section */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="space-y-6"
                >
                    <div className="inline-flex items-center gap-2 text-primary font-bold tracking-tight text-xl">
                        <Target className="w-6 h-6" />
                        Performance Summary
                    </div>
                    
                    <div className="space-y-4">
                        {chartData.sort((a: any, b: any) => b.score - a.score).map((item: any, idx: number) => (
                            <motion.div 
                                key={item.category}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className="group relative"
                            >
                                <div className="flex items-center justify-between mb-2 px-1">
                                    <span className="text-sm font-bold text-foreground/80 group-hover:text-primary transition-colors">{item.category}</span>
                                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                                        item.score >= 4 ? "bg-green-500/10 text-green-600" :
                                        item.score >= 2 ? "bg-amber-500/10 text-amber-600" :
                                        "bg-red-500/10 text-red-600"
                                    }`}>
                                        {item.score.toFixed(1)} / 5
                                    </span>
                                </div>
                                <div className="h-2 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden border border-border/10">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${(item.score / 5) * 100}%` }}
                                        transition={{ duration: 1, delay: 0.5 + idx * 0.1 }}
                                        viewport={{ once: true }}
                                        className={`h-full rounded-full ${
                                            item.score >= 4 ? "bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.3)]" :
                                            item.score >= 2 ? "bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.3)]" :
                                            "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.3)]"
                                        }`}
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </motion.div>
            </div>

            {/* Recommendations Section */}
            <section className="space-y-12">
                <div className="text-center space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-widest border border-accent/10">
                        <Lightbulb className="w-3 h-3" />
                        Recommendations
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Your Path to <span className="text-accent underline decoration-accent/20 decoration-8 underline-offset-4">Acceleration</span></h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Strategic insights tailored to your specific performance indicators.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {chartData.map((item: any, idx: number) => {
                        const feedback = AUDIT_DATA[item.category];
                        if (!feedback) return null;

                        let scoreKey: "gt4" | "btw2and4" | "lt2" = "lt2";
                        if (item.score > 4) scoreKey = "gt4";
                        else if (item.score >= 2) scoreKey = "btw2and4";

                        const recommendation = feedback.scores[scoreKey];

                        return (
                            <motion.div
                                key={item.category}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className="group bg-white dark:bg-slate-900 border border-border/50 rounded-[2.5rem] p-8 md:p-10 shadow-lg hover:shadow-2xl hover:border-primary/30 transition-all duration-500 flex flex-col h-full relative overflow-hidden"
                            >
                                {/* Decorative elements */}
                                <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12">
                                    {item.score >= 4 ? <CheckCircle2 className="w-24 h-24 text-green-500" /> : <TrendingUp className="w-24 h-24 text-primary" />}
                                </div>

                                <div className="relative z-10 flex flex-col h-full">
                                    <div className="flex items-center justify-between mb-8">
                                        <Badge variant="outline" className={`rounded-xl px-4 py-1.5 font-bold uppercase tracking-widest text-[10px] ${
                                            item.score >= 4 ? "border-green-500/30 text-green-600 bg-green-500/5" :
                                            item.score >= 2 ? "border-amber-500/30 text-amber-600 bg-amber-500/5" :
                                            "border-red-500/30 text-red-600 bg-red-500/5"
                                        }`}>
                                            Score: {item.score.toFixed(1)}
                                        </Badge>
                                        <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 flex items-center justify-center">
                                            {item.score >= 4 ? <TrendingUp className="w-6 h-6 text-green-500" /> : <Lightbulb className="w-6 h-6 text-primary" />}
                                        </div>
                                    </div>

                                    <h3 className="text-xl md:text-2xl font-bold mb-4 tracking-tight group-hover:text-primary transition-colors">{item.category}</h3>
                                    
                                    <div className="space-y-6 flex-1">
                                        <div>
                                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground block mb-2 px-1">Strategic Importance</span>
                                            <p className="text-sm text-muted-foreground leading-relaxed italic border-l-2 border-primary/20 pl-4 py-1">
                                                {feedback.importance}
                                            </p>
                                        </div>
                                        
                                        <div>
                                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary block mb-2 px-1">Actionable Insight</span>
                                            <p className="text-[15px] font-medium leading-relaxed text-foreground/80">
                                                {recommendation}
                                            </p>
                                        </div>
                                    </div>

                                    {!isAuthenticated && (
                                        <div className="mt-8 pt-6 border-t border-border/50 group/link">
                                            <button 
                                                onClick={() => setIsEnquiryOpen(true)}
                                                className="flex items-center gap-2 text-sm font-bold text-primary group-hover/link:gap-3 transition-all"
                                            >
                                                Request Specialized Support
                                                <ArrowRight className="w-4 h-4" />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            {/* Final CTA */}
            <motion.section
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative bg-gradient-to-br from-[#1e40af] via-[#1e3a8a] to-[#0a1945] rounded-[3.5rem] p-12 md:p-20 overflow-hidden text-center text-white border border-white/10 shadow-2xl"
            >
                {/* Background effects */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.1),transparent)] opacity-40" />
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary/30 rounded-full blur-[100px] pointer-events-none" />
                
                <div className="relative z-10 max-w-3xl mx-auto space-y-8">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Ready to boost your <span className="text-blue-400">export readiness?</span></h2>
                    <p className="text-white/60 text-lg leading-relaxed">
                        Our specialists are ready to help you implement these recommendations and accelerate your international expansion journey.
                    </p>
                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-6">
                        {!isAuthenticated && (
                            <Button 
                                variant="primary" 
                                className="bg-white text-slate-900 hover:bg-blue-50 w-full sm:w-auto px-12 h-16 rounded-3xl font-black text-md shadow-2xl shadow-white/5 group"
                                onClick={() => setIsEnquiryOpen(true)}
                            >
                                Get Professional Support
                                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                            </Button>
                        )}
                        <Button 
                            variant="primary" 
                            className="bg-white text-slate-900 hover:bg-blue-50 w-full sm:w-auto px-12 h-16 rounded-3xl font-black text-md shadow-2xl shadow-white/5 group h-16"
                            onClick={() => window.location.href = "/self-assessment"}
                        >
                            Retake Assessment
                            <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </div>
                </div>
            </motion.section>

            <EnquiryDialog open={isEnquiryOpen} onOpenChange={setIsEnquiryOpen} />
        </div>
    );
}
