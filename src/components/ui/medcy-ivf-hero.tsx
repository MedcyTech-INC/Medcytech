"use client";

import { motion, type Variants } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Calendar, Stethoscope, TrendingUp, FlaskConical, Users } from "lucide-react";

import InteractiveBackground from "./InteractiveBackground";

interface HeroPillar {
    name: string;
    detail: string;
}

interface HeroContent {
    badge?: string;
    titleLead?: string;
    titleHighlight?: string;
    title: string;
    subtitle: string;
    ctaText?: string;
    secondaryCtaText?: string;
    pillars?: HeroPillar[];
}

const pillarIcons = [Stethoscope, TrendingUp, FlaskConical, Users];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.05,
        },
    },
};

const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
    },
};

const lineRevealVariants: Variants = {
    hidden: { opacity: 0, y: "100%" },
    visible: {
        opacity: 1,
        y: "0%",
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
};

export default function MedcyIvfHero({ content }: { content: HeroContent }) {
    const navigate = useNavigate();

    const scrollToProducts = () => {
        const el = document.getElementById("core-solutions");
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
            navigate("/#core-solutions");
        }
    };

    const titleLead = content.titleLead || "Building Intelligent";
    const titleHighlight = content.titleHighlight || "Software for Healthcare.";
    const pillars = content.pillars ?? [];

    return (
        <InteractiveBackground
            className="min-h-0"
            exclusionArea={{ width: "1300px", height: "650px", left: "50%" }}
        >
            {/* Ambient Breathing Radial Glow */}
            <motion.div
                aria-hidden="true"
                animate={{
                    scale: [1, 1.08, 1],
                    opacity: [0.28, 0.45, 0.28],
                }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[760px] h-[320px] sm:h-[420px] rounded-full bg-[#4ABFB0]/25 blur-[110px] pointer-events-none z-[2]"
            />

            {/* Half Lotus Brand Motif with Gold (Left Side - Bottom 70% Only) */}
            <div className="absolute left-0 bottom-0 h-[70vh] sm:h-[70%] max-h-[70vh] pointer-events-none select-none z-[4] flex items-end justify-start overflow-hidden">
                <motion.img
                    src="/lotus_with_gold_half_right.png"
                    alt="Medcy Brand Motif Left"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 0.38, x: 0, y: [0, -6, 0] }}
                    transition={{
                        opacity: { duration: 1.1, ease: "easeOut" },
                        x: { duration: 1.1, ease: "easeOut" },
                        y: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                    }}
                    className="h-full w-auto max-h-[70vh] object-contain object-left-bottom"
                />
            </div>

            {/* Half Lotus Brand Motif with Gold (Right Side - Top 70% Only) */}
            <div className="absolute right-0 top-0 h-[70vh] sm:h-[70%] max-h-[70vh] pointer-events-none select-none z-[4] flex items-start justify-end overflow-hidden">
                <motion.img
                    src="/lotus_with_gold_half_left.png"
                    alt="Medcy Brand Motif Right"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 0.38, x: 0, y: [0, 6, 0] }}
                    transition={{
                        opacity: { duration: 1.1, ease: "easeOut" },
                        x: { duration: 1.1, ease: "easeOut" },
                        y: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 },
                    }}
                    className="h-full w-auto max-h-[70vh] object-contain object-right-top"
                />
            </div>

            {/* Hero Centered Layout */}
            <div className="relative z-10 flex flex-col items-center justify-between text-center px-6 md:px-12 lg:px-16 max-w-6xl mx-auto w-full pt-28 pb-10 sm:pt-32 sm:pb-12 md:pt-34 md:pb-12 min-h-[calc(100vh-1rem)] flex-1">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                    className="w-full flex flex-col items-center my-auto"
                >
                    {/* Factual Product Category Badge */}
                    {content.badge && (
                        <motion.div
                            variants={fadeUpVariants}
                            className="inline-flex items-center justify-center gap-2.5 px-5 py-2 rounded-full bg-white/70 border border-[#0f3d32]/12 text-[#0f3d32] text-xs sm:text-sm font-bold tracking-widest mb-6 uppercase shadow-[0_6px_20px_rgba(15,61,50,0.06)] backdrop-blur-md"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ABFB0] opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1294a7]" />
                            </span>
                            {content.badge}
                        </motion.div>
                    )}

                    {/* Animated Two-Line Editorial Headline */}
                    <h1
                        className="text-[38px] sm:text-[52px] md:text-[64px] lg:text-[74px] leading-[1.08] mb-5 text-[#22302c] tracking-tight max-w-4xl mx-auto"
                        style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
                    >
                        <span className="block overflow-hidden pb-1">
                            <motion.span variants={lineRevealVariants} className="block">
                                {titleLead}
                            </motion.span>
                        </span>
                        <span className="block overflow-hidden pb-2 relative">
                            <motion.span
                                variants={lineRevealVariants}
                                className="inline-block bg-gradient-to-r from-[#0f3d32] via-[#1c6b58] to-[#1294a7] bg-clip-text text-transparent font-medium"
                            >
                                {titleHighlight}
                            </motion.span>
                            {/* Animated Accent Underline */}
                            <motion.span
                                aria-hidden="true"
                                initial={{ scaleX: 0, opacity: 0 }}
                                animate={{ scaleX: 1, opacity: 1 }}
                                transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                                className="block mx-auto mt-1 h-[3px] w-40 sm:w-64 origin-center rounded-full bg-gradient-to-r from-transparent via-[#4ABFB0] to-transparent"
                            />
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <motion.p
                        variants={fadeUpVariants}
                        className="text-[#465b55] text-base sm:text-lg md:text-[19px] max-w-2xl font-normal leading-[1.65] mb-9 tracking-normal text-center mx-auto"
                    >
                        {content.subtitle}
                    </motion.p>

                    {/* Dual CTA Row */}
                    <motion.div
                        variants={fadeUpVariants}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
                    >
                        {/* Primary CTA */}
                        <motion.button
                            whileHover={{
                                scale: 1.03,
                                y: -2,
                                boxShadow: "0 22px 44px rgba(15, 61, 50, 0.34)",
                            }}
                            whileTap={{ scale: 0.97 }}
                            onClick={scrollToProducts}
                            className="group relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#0f3d32] text-white font-semibold text-base sm:text-lg shadow-[0_14px_30px_rgba(15,61,50,0.28)] transition-colors duration-300 cursor-pointer"
                        >
                            {/* Subtle sheen sweep on hover */}
                            <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                            <span className="relative z-10">{content.ctaText || "Explore Our Products"}</span>
                            <ArrowRight className="relative z-10 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                        </motion.button>

                        {/* Secondary CTA */}
                        <motion.button
                            whileHover={{
                                scale: 1.03,
                                y: -2,
                                boxShadow: "0 16px 32px rgba(15, 61, 50, 0.12)",
                            }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => navigate("/contact")}
                            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white/80 hover:bg-white text-[#0f3d32] border border-[#0f3d32]/20 font-semibold text-base sm:text-lg backdrop-blur-md shadow-[0_8px_24px_rgba(15,61,50,0.08)] transition-all duration-300 cursor-pointer"
                        >
                            <Calendar className="w-4 h-4 text-[#1294a7] transition-transform duration-300 group-hover:scale-110" />
                            <span>{content.secondaryCtaText || "Book a Demo"}</span>
                        </motion.button>
                    </motion.div>

                    {/* Software Ecosystem Strip (No Fabricated Metrics) */}
                    {pillars.length > 0 && (
                        <motion.div
                            variants={fadeUpVariants}
                            className="mt-10 sm:mt-12 w-full max-w-4xl mx-auto"
                        >
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 p-3 rounded-3xl bg-white/75 backdrop-blur-xl border border-white/90 shadow-[0_12px_36px_rgba(15,61,50,0.08)]">
                                {pillars.map((pillar, idx) => {
                                    const Icon = pillarIcons[idx % pillarIcons.length];
                                    return (
                                        <motion.button
                                            key={pillar.name}
                                            type="button"
                                            onClick={scrollToProducts}
                                            initial={{ opacity: 0, y: 12 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{
                                                duration: 0.5,
                                                delay: 0.5 + idx * 0.08,
                                                ease: [0.22, 1, 0.36, 1],
                                            }}
                                            whileHover={{ y: -2, backgroundColor: "rgba(255, 255, 255, 0.95)" }}
                                            className="flex items-center gap-3 text-left px-3.5 py-2.5 rounded-2xl bg-white/50 border border-[#0f3d32]/8 transition-all duration-200 cursor-pointer group"
                                        >
                                            <div className="w-9 h-9 rounded-xl bg-[#0f3d32]/8 group-hover:bg-[#0f3d32] text-[#0f3d32] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                                                <Icon className="w-4 h-4" />
                                            </div>
                                            <div className="min-w-0">
                                                <div className="text-xs sm:text-sm font-bold text-[#0f3d32] truncate">
                                                    {pillar.name}
                                                </div>
                                                <div className="text-[11px] text-[#465b55] truncate">
                                                    {pillar.detail}
                                                </div>
                                            </div>
                                        </motion.button>
                                    );
                                })}
                            </div>
                        </motion.div>
                    )}
                </motion.div>
            </div>
        </InteractiveBackground>
    );
}
