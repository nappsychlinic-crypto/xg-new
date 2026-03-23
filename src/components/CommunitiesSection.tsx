"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Users, Globe, ChevronLeft, ChevronRight, Landmark, Compass } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/Button";

const communities = [
    {
        name: "APAC Community",
        region: "Asia Pacific",
        id: "apac",
        icon: Globe,
        color: "from-blue-400 to-indigo-500",
    },
    {
        name: "Europe Community",
        region: "Europe",
        id: "europe",
        icon: Users,
        color: "from-teal-400 to-emerald-500",
    },
    {
        name: "Americas Community",
        region: "Americas",
        id: "americas",
        icon: MessageSquare,
        color: "from-purple-400 to-pink-500",
    },
    {
        name: "Middle-East Community",
        region: "Middle East",
        id: "middle-east",
        icon: Landmark,
        color: "from-amber-400 to-orange-500",
    },
    {
        name: "ASEAN Community",
        region: "Southeast Asia",
        id: "asean",
        icon: Compass,
        color: "from-cyan-400 to-blue-500",
    },
];

export default function CommunitiesSection() {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        align: "start",
        loop: true,
        slidesToScroll: 1,
        breakpoints: {
            "(min-width: 768px)": { slidesToScroll: 1 }
        }
    });

    const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
    const [nextBtnEnabled, setNextBtnEnabled] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);

    const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
        setPrevBtnEnabled(emblaApi.canScrollPrev());
        setNextBtnEnabled(emblaApi.canScrollNext());
    }, [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;
        onSelect();
        emblaApi.on("select", onSelect);
        emblaApi.on("reInit", onSelect);
    }, [emblaApi, onSelect]);

    return (
        <section className="relative py-28 px-4 bg-gradient-to-br from-[#1e40af] via-[#1e3a8a] to-[#0a1945] overflow-hidden">
            {/* Background elements matched to Hero CTA banner */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.1),transparent)] opacity-40 pointer-events-none" />
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="relative container mx-auto max-w-7xl">
                <div className="flex flex-col items-center text-center mb-16 gap-6">
                    <div className="w-full">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-[10px] font-bold uppercase tracking-widest mb-4 border border-white/10">
                                <Users className="w-3.5 h-3.5" />
                                Global Network
                            </div>
                            <h2 className="text-2xl md:text-5xl font-bold text-white mb-4 tracking-tight text-center">
                                Be part of our <span className="text-blue-300">global community</span>
                            </h2>
                            <p className="text-blue-100/70 text-lg max-w-2xl mx-auto leading-relaxed">
                                Connect with SMEs and market specialists from across the globe to share insights and opportunities.
                            </p>
                        </motion.div>
                    </div>

                    {/* Navigation buttons */}
                    <div className="flex gap-4">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={scrollPrev}
                            className="rounded-full border-white/20 bg-white/10 text-white hover:bg-white/20 h-12 w-12 backdrop-blur-md"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </Button>
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={scrollNext}
                            className="rounded-full border-white/20 bg-white/10 text-white hover:bg-white/20 h-12 w-12 backdrop-blur-md"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </Button>
                    </div>
                </div>

                {/* Carousel container */}
                <div className="overflow-hidden" ref={emblaRef}>
                    <div className="flex -ml-6">
                        {communities.map((community, i) => (
                            <div key={community.id} className="flex-[0_0_100%] md:flex-[0_0_33.33%] pl-6">
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: i * 0.1 }}
                                    className="h-full"
                                >
                                    <div className="group relative h-full bg-white border border-white/20 rounded-[2.5rem] p-8 md:p-10 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1 transition-all duration-500 overflow-hidden box-border flex flex-col items-center text-center">
                                        {/* Hover Gradient effect */}
                                        <div className={`absolute inset-0 bg-gradient-to-br ${community.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                                        
                                        <div className="relative z-10 w-full flex flex-col items-center">
                                            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${community.color} mb-8 shadow-xl group-hover:scale-110 transition-transform duration-500`}>
                                                <community.icon className="w-8 h-8 text-white" />
                                            </div>
                                            <h3 className="text-slate-900 font-bold text-2xl mb-3 group-hover:text-primary transition-colors tracking-tight">
                                                {community.name}
                                            </h3>
                                            <p className="text-slate-500 text-base mb-8 leading-relaxed max-w-[240px]">
                                                Join discussions with {community.region}-based experts and brands expanding their horizons.
                                            </p>
                                            <div className="mt-auto flex items-center text-xs font-black uppercase tracking-[0.2em] text-primary bg-primary/5 px-4 py-2 rounded-full border border-primary/10 group-hover:bg-primary group-hover:text-white transition-all">
                                                <span className="w-2 h-2 rounded-full bg-primary group-hover:bg-white mr-3 animate-pulse" />
                                                xxx Discussions
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Dots indicator */}
                <div className="flex justify-center gap-3 mt-12">
                    {communities.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => emblaApi && emblaApi.scrollTo(i)}
                            className={`h-1.5 transition-all duration-500 rounded-full ${i === selectedIndex ? "bg-blue-400 w-8" : "bg-white/20 w-1.5"}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
