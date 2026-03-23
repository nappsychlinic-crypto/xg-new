"use client";

import { Section } from "@/components/ui/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Globe2, BarChart3, Users } from "lucide-react";

const features = [
    {
        title: "Global Network",
        desc: "Access a vast network of vetted partners and distributors across ASEAN, Middle East, and LATAM to accelerate your market entry.",
        icon: Globe2
    },
    {
        title: "Data-Driven Insights",
        desc: "Make informed decisions with our proprietary market readiness assessments and real-time analytics tailored to your industry.",
        icon: BarChart3
    },
    {
        title: "Local Expertise",
        desc: "Benefit from our on-the-ground experts who understand the cultural, legal, and regulatory nuances of each target market.",
        icon: Users
    },
];

export default function Features() {
    return (
        <Section className="bg-muted/30">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose XareGrowth?</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                    We provide the tools, expertise, and network you need to succeed in new markets.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {features.map((feature, i) => (
                    <Card key={i} className="bg-background border-border/50 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10 group">
                        <CardHeader>
                            <div className="mb-4 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                <feature.icon className="w-6 h-6 text-primary" />
                            </div>
                            <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </Section>
    );
}
