/* ═══════════════════════════════════════════════════════════
   THE LEGAL PRECEDENT — Landmark Victory + Blog Grid
   
   Section 1: The landmark civil summary judgment details
   Section 2: Brief logo meaning (links to About for full story)
   Section 3: Updates/blog placeholder with skeleton loaders
   ═══════════════════════════════════════════════════════════ */

"use client";

import AnimatedSection from "@/components/AnimatedSection";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BookOpen, Landmark } from "lucide-react";
import Link from "next/link";

/* ── Fade variant ──────────────────────────────────────── */
const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, delay, ease: [0.25, 0.4, 0.25, 1] },
    }),
};

/* ── Skeleton loader component ─────────────────────────── */
function SkeletonCard() {
    return (
        <Card className="h-full border-2 border-brand-black/5 overflow-hidden">
            {/* Image skeleton */}
            <div className="h-48 bg-gradient-to-r from-brand-black/5 via-brand-black/10 to-brand-black/5 animate-pulse" />
            <CardHeader>
                {/* Title skeleton */}
                <div className="space-y-2">
                    <div className="h-5 w-3/4 bg-brand-black/10 rounded animate-pulse" />
                    <div className="h-5 w-1/2 bg-brand-black/10 rounded animate-pulse" />
                </div>
            </CardHeader>
            <CardContent>
                {/* Description skeleton */}
                <div className="space-y-2">
                    <div className="h-3 w-full bg-brand-black/5 rounded animate-pulse" />
                    <div className="h-3 w-full bg-brand-black/5 rounded animate-pulse" />
                    <div className="h-3 w-2/3 bg-brand-black/5 rounded animate-pulse" />
                </div>
                {/* Date skeleton */}
                <div className="mt-4 h-3 w-24 bg-brand-black/5 rounded animate-pulse" />
            </CardContent>
        </Card>
    );
}

/* ── Key case facts ────────────────────────────────────── */
const CASE_FACTS = [
    {
        label: "Court",
        value: "Supreme Court of Newfoundland and Labrador",
    },
    {
        label: "Type",
        value: "Civil Summary Judgment",
    },
    {
        label: "Outcome",
        value: "Judgment in favour of the Plaintiff (Survivor)",
    },
    {
        label: "Significance",
        value: "Established civil liability for NCDII with enforceable damages",
    },
];

export default function ThePrecedentPage() {
    return (
        <>
            {/* ═══════════════════════════════════════════════
          HERO
          ═══════════════════════════════════════════════ */}
            <section className="section-padding min-h-[50vh] flex flex-col justify-center">
                <div className="max-w-4xl mx-auto">
                    <motion.p
                        className="text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-brand-red mb-6"
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={0}
                    >
                        Case Law &amp; Advocacy
                    </motion.p>

                    <motion.h1
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-extrabold text-brand-black leading-[1.05] mb-8"
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={0.15}
                    >
                        The Legal
                        <br />
                        <span className="text-brand-red">Precedent</span>
                    </motion.h1>

                    <motion.p
                        className="text-lg md:text-xl text-brand-black/60 leading-relaxed max-w-2xl"
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={0.3}
                    >
                        How one survivor&apos;s fight in the Supreme Court of Newfoundland and Labrador
                        is reshaping the legal landscape for victims of non-consensual intimate image
                        distribution across Canada.
                    </motion.p>

                    <motion.div
                        className="mt-10 w-20 h-[3px] bg-brand-red"
                        initial={{ scaleX: 0, originX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                    />
                </div>
            </section>

            {/* ═══════════════════════════════════════════════
          SECTION 1 — The Landmark Victory
          ═══════════════════════════════════════════════ */}
            <section className="section-padding bg-brand-white">
                <AnimatedSection className="max-w-4xl mx-auto">
                    <div className="flex items-center gap-3 mb-10">
                        <Landmark className="h-7 w-7 text-brand-red" strokeWidth={1.5} />
                        <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-black">
                            The Landmark Victory
                        </h2>
                    </div>

                    {/* Case fact strip */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                        {CASE_FACTS.map((fact) => (
                            <div
                                key={fact.label}
                                className="p-5 border-2 border-brand-black/10 rounded-lg"
                            >
                                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-red mb-1">
                                    {fact.label}
                                </p>
                                <p className="text-sm md:text-base font-medium text-brand-black">
                                    {fact.value}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-6 text-base md:text-lg text-brand-black/70 leading-relaxed">
                        <p>
                            In a jurisdiction where NCDII cases have historically been underreported and
                            under-litigated, this civil summary judgment marked a turning point. The survivor,
                            identified publicly only as &ldquo;J,&rdquo; brought a civil action against the
                            individual who distributed intimate images of her without consent.
                        </p>

                        <p>
                            The court found overwhelmingly in J&apos;s favour. The judgment recognized that the
                            distribution of intimate images constitutes a{" "}
                            <strong className="text-brand-black">
                                serious invasion of privacy and a violation of dignity
                            </strong>{" "}
                            warranting substantial damages. It demonstrated that even where criminal proceedings
                            may be slow or uncertain, the civil courts provide a powerful, accessible avenue
                            for survivor justice.
                        </p>

                        <blockquote className="editorial-quote my-10">
                            &ldquo;This judgment is not just about one case. It is a message to every
                            perpetrator in this country: the courts will hold you accountable, and the
                            cost will be significant.&rdquo;
                        </blockquote>

                        <p>
                            The precedent set by this case is particularly significant for several reasons:
                        </p>

                        <ul className="space-y-4 ml-4 my-6">
                            {[
                                "It confirmed that facial identification is NOT required — unique physical identifiers (such as tattoos) are sufficient to establish identity.",
                                "It demonstrated that civil summary judgment is an efficient pathway, avoiding the need for a full trial.",
                                "It established concrete, enforceable monetary damages for NCDII — signalling to future courts and litigants that these cases have quantifiable value.",
                                "It created a replicable legal framework for survivors in Newfoundland and Labrador, and by persuasive authority, across Canada.",
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <ArrowRight className="h-5 w-5 text-brand-red shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </AnimatedSection>
            </section>

            {/* ═══════════════════════════════════════════════
          SECTION 2 — Logo Meaning (Compact / Links to About)
          ═══════════════════════════════════════════════ */}
            <section className="section-padding">
                <AnimatedSection className="max-w-4xl mx-auto">
                    <div className="flex flex-col md:flex-row items-start gap-10 md:gap-16">
                        {/* Logo visual */}
                        <div className="flex-shrink-0 w-full md:w-auto flex justify-center md:justify-start">
                            <div className="p-10 border-2 border-brand-black/10 rounded-lg">
                                <div className="relative inline-block">
                                    <div className="absolute inset-0 flex items-center pointer-events-none" aria-hidden="true">
                                        <div className="w-full h-[4px] bg-brand-red" />
                                    </div>
                                    <span className="relative font-serif font-black text-3xl md:text-4xl tracking-[0.15em] uppercase">
                                        <span className="text-brand-black">Cens</span>
                                        <span className="text-brand-red mx-1">✦</span>
                                        <span className="text-brand-red">red</span>
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Explanation text */}
                        <div>
                            <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-black mb-6">
                                The Brand Is the Weapon, Reclaimed
                            </h2>
                            <p className="text-base md:text-lg text-brand-black/70 leading-relaxed mb-6">
                                The CENSORED logo places the exact identifier used against J — her compass
                                rose tattoo — at its centre, then strikes a red line through it. The weapon
                                of violation becomes the symbol of defiance. The survivor defines the
                                narrative now.
                            </p>
                            <Link
                                href="/about"
                                className="inline-flex items-center gap-2 text-brand-red font-semibold hover:underline underline-offset-4 transition-colors"
                            >
                                Read the full story behind the logo
                                <ArrowUpRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </AnimatedSection>
            </section>

            {/* ═══════════════════════════════════════════════
          SECTION 3 — Updates / Blog Grid (Skeleton Loaders)
          ═══════════════════════════════════════════════ */}
            <section className="section-padding bg-brand-white">
                <AnimatedSection className="max-w-6xl mx-auto">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <BookOpen className="h-7 w-7 text-brand-red" strokeWidth={1.5} />
                                <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-black">
                                    Updates &amp; Insights
                                </h2>
                            </div>
                            <p className="text-base text-brand-black/50">
                                Blog posts, news, and official merchandise — coming soon.
                            </p>
                        </div>
                    </div>

                    {/* Skeleton grid — placeholder for future blog/merch */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.08 }}
                            >
                                <SkeletonCard />
                            </motion.div>
                        ))}
                    </div>

                    {/* Coming soon message */}
                    <div className="mt-12 text-center">
                        <p className="text-sm text-brand-black/40 font-medium">
                            Content is being prepared. Check back soon for updates, articles, and official CENSORED merchandise.
                        </p>
                    </div>
                </AnimatedSection>
            </section>
        </>
    );
}
