/* ═══════════════════════════════════════════════════════════
   HOME PAGE — The Landing Page
   Hero section + 3-pillar navigation cards.
   
   Design: Full viewport hero with massive serif headline,
   staggered Framer Motion animations, and a grid of
   editorial navigation cards with hover-lift effects.
   ═══════════════════════════════════════════════════════════ */

"use client";

import AnimatedSection from "@/components/AnimatedSection";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, HeartHandshake, Landmark, Scale } from "lucide-react";
import Link from "next/link";

/* ── Pillar Card Data ──────────────────────────────────── */
const PILLARS = [
    {
        title: "Know The Law",
        href: "/know-the-law",
        description:
            "Understand your rights. Learn how Canadian criminal and civil law protects survivors of non-consensual intimate image distribution.",
        icon: Scale,
        accent: "group-hover:text-brand-red",
    },
    {
        title: "The Legal Precedent",
        href: "/the-precedent",
        description:
            "Read about the landmark civil summary judgment in the Supreme Court of Newfoundland and Labrador that is setting the standard.",
        icon: Landmark,
        accent: "group-hover:text-brand-red",
    },
    {
        title: "Find Support",
        href: "/find-support",
        description:
            "Access verified resources, hotlines, and technology tools to protect yourself by removing your images. You are not alone.",
        icon: HeartHandshake,
        accent: "group-hover:text-brand-red",
    },
];

/* ── Stagger Animation Variants ────────────────────────── */
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.3,
        },
    },
};

const wordVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.25, 0.4, 0.25, 1] },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.25, 0.4, 0.25, 1] },
    },
};

export default function HomePage() {
    /* Split headline into words for staggered animation */
    const headline = "Revenge Porn is a Crime.";
    const subheadline = "It's Time to Reclaim the Narrative.";
    const headlineWords = headline.split(" ");
    const subheadlineWords = subheadline.split(" ");

    return (
        <>
            {/* ═══════════════════════════════════════════════
          HERO SECTION — Full viewport, centered
          ═══════════════════════════════════════════════ */}
            <section className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-16 lg:px-24">
                {/* Subtle background pattern */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(220,38,38,0.03)_0%,transparent_50%)] pointer-events-none" aria-hidden="true" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(9,9,11,0.02)_0%,transparent_50%)] pointer-events-none" aria-hidden="true" />

                <div className="relative max-w-5xl text-center">
                    {/* ── Massive Serif Headline ──────────────── */}
                    <motion.h1
                        className="font-serif font-extrabold text-brand-black"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        aria-label={`${headline} ${subheadline}`}
                    >
                        {/* First line */}
                        <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.1] mb-2 md:mb-4">
                            {headlineWords.map((word, i) => (
                                <motion.span
                                    key={i}
                                    variants={wordVariants}
                                    className="inline-block mr-[0.25em]"
                                >
                                    {word}
                                </motion.span>
                            ))}
                        </span>

                        {/* Second line — with red accent */}
                        <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.1]">
                            {subheadlineWords.map((word, i) => (
                                <motion.span
                                    key={i}
                                    variants={wordVariants}
                                    className={`inline-block mr-[0.25em] ${word === "Reclaim" || word === "Narrative."
                                            ? "text-brand-red"
                                            : ""
                                        }`}
                                >
                                    {word}
                                </motion.span>
                            ))}
                        </span>
                    </motion.h1>

                    {/* ── Subtext ────────────────────────────── */}
                    <motion.p
                        className="mt-8 md:mt-12 mx-auto max-w-2xl text-base md:text-lg lg:text-xl text-brand-black/60 font-sans leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 1.2 }}
                    >
                        The non-consensual distribution of intimate images is not a mistake, not a
                        lapse in judgment, and not a &ldquo;leak.&rdquo; It is a{" "}
                        <strong className="text-brand-black font-semibold">calculated violation</strong> — and
                        in Canada, it is a <strong className="text-brand-red font-semibold">criminal offence</strong>.
                    </motion.p>

                    {/* ── Divider line ───────────────────────── */}
                    <motion.div
                        className="mt-8 mx-auto w-24 h-px bg-brand-red/40"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay: 1.5 }}
                    />
                </div>

                {/* ── Scroll Indicator ─────────────────────── */}
                <motion.div
                    className="absolute bottom-10 flex flex-col items-center gap-2 text-brand-black/30"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 0.5 }}
                >
                    <span className="text-xs font-semibold tracking-widest uppercase">Explore</span>
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <ChevronDown className="h-5 w-5" />
                    </motion.div>
                </motion.div>
            </section>

            {/* ═══════════════════════════════════════════════
          3-PILLAR NAVIGATION CARDS
          ═══════════════════════════════════════════════ */}
            <section className="section-padding bg-brand-white" id="pillars">
                <AnimatedSection className="max-w-7xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center mb-16 md:mb-20">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-brand-black">
                            Three Paths Forward
                        </h2>
                        <p className="mt-4 text-base md:text-lg text-brand-black/50 font-sans max-w-xl mx-auto">
                            Knowledge is power. Choose where to begin.
                        </p>
                    </div>

                    {/* Card Grid */}
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        {PILLARS.map((pillar) => (
                            <motion.div key={pillar.href} variants={cardVariants}>
                                <Link href={pillar.href} className="group block h-full">
                                    <Card className="h-full border-2 border-brand-black/10 hover:border-brand-red hover:-translate-y-2 hover:shadow-xl transition-all duration-300 cursor-pointer">
                                        <CardHeader className="pb-4">
                                            {/* Icon */}
                                            <div className="mb-4">
                                                <pillar.icon
                                                    className={`h-10 w-10 md:h-12 md:w-12 text-brand-black/70 transition-colors duration-300 ${pillar.accent}`}
                                                    strokeWidth={1.5}
                                                />
                                            </div>
                                            <CardTitle className="text-xl md:text-2xl group-hover:text-brand-red transition-colors duration-300">
                                                {pillar.title}
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <CardDescription className="text-sm md:text-base leading-relaxed">
                                                {pillar.description}
                                            </CardDescription>
                                            {/* Arrow indicator */}
                                            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-brand-black/40 group-hover:text-brand-red transition-colors duration-300">
                                                <span>Learn more</span>
                                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatedSection>
            </section>

            {/* ═══════════════════════════════════════════════
          CALL TO ACTION — Bottom section
          ═══════════════════════════════════════════════ */}
            <section className="section-padding">
                <AnimatedSection className="max-w-4xl mx-auto text-center">
                    <blockquote className="editorial-quote text-left md:text-center border-l-4 md:border-l-0 md:border-t-4 md:border-brand-red md:pt-8 md:pl-0">
                        &ldquo;Instead of silencing me, it ignited a movement. Every survivor
                        who speaks their truth dismantles the shame that never belonged
                        to them.&rdquo;
                    </blockquote>

                    <div className="mt-10 md:mt-14">
                        <Link
                            href="/share-your-story"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-black text-white font-semibold text-sm tracking-wide uppercase rounded-md hover:bg-brand-red transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
                        >
                            Share Your Story
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </AnimatedSection>
            </section>
        </>
    );
}
