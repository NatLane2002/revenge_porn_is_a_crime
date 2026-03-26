/* ═══════════════════════════════════════════════════════════
   SHARE YOUR STORY — Email Contact Page
   
   A premium editorial-style page that directs survivors to
   share their story via secure email. Opens the user's
   default mail client (Outlook, etc.) with the recipient
   pre-filled.
   
   Design: Full editorial layout with hero, trust signals,
   step-by-step guidance, and prominent call-to-action.
   ═══════════════════════════════════════════════════════════ */

"use client";

import AnimatedSection from "@/components/AnimatedSection";
import { motion } from "framer-motion";
import {
    AlertTriangle,
    ArrowRight,
    Copy,
    Check,
    Mail,
    Shield,
    ShieldCheck,
    Lock,
    EyeOff,
    Heart,
} from "lucide-react";
import Link from "next/link";
import { useState, useCallback } from "react";

/* ── Constants ────────────────────────────────────────── */
const SUPPORT_EMAIL = "support4revengeporn@proton.me";
const MAILTO_LINK = `mailto:${SUPPORT_EMAIL}?subject=My%20Story%20%E2%80%94%20Confidential&body=Hello%2C%0A%0AI%20am%20reaching%20out%20to%20share%20my%20story.%20Please%20treat%20this%20message%20with%20the%20utmost%20confidentiality.%0A%0A%5BPlease%20write%20your%20story%20here.%20Remember%3A%20do%20not%20include%20real%20names%2C%20specific%20locations%2C%20or%20identifying%20details%20for%20your%20safety.%5D%0A%0AThank%20you.`;

/* ── Fade variant ──────────────────────────────────────── */
const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, delay, ease: [0.25, 0.4, 0.25, 1] },
    }),
};

/* ── Trust Signal Data ─────────────────────────────────── */
const TRUST_SIGNALS = [
    {
        icon: Lock,
        title: "End-to-End Encrypted",
        description:
            "ProtonMail uses zero-access encryption. Your message is protected from the moment you send it.",
    },
    {
        icon: EyeOff,
        title: "Complete Anonymity",
        description:
            "You are never required to reveal your identity. Use an alias or remain entirely anonymous.",
    },
    {
        icon: Shield,
        title: "No Data Stored",
        description:
            "We do not operate a database. Your story lives only in secure email — nowhere else.",
    },
    {
        icon: Heart,
        title: "Handled With Care",
        description:
            "Every message is read by a real person who understands. You will never be judged.",
    },
];

/* ── Step Data ─────────────────────────────────────────── */
const STEPS = [
    {
        number: "01",
        title: "Click the button below",
        description:
            "Your default email application (Outlook, Gmail, Apple Mail, etc.) will open automatically with our address pre-filled.",
    },
    {
        number: "02",
        title: "Write your story",
        description:
            "Share as much or as little as you are comfortable with. A template is included in the email body to guide you.",
    },
    {
        number: "03",
        title: "Press send",
        description:
            "Your message reaches us through ProtonMail's encrypted servers. It is that simple — and that secure.",
    },
];

export default function ShareYourStoryPage() {
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = useCallback(async () => {
        try {
            await navigator.clipboard.writeText(SUPPORT_EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            /* Fallback for older browsers */
            const textarea = document.createElement("textarea");
            textarea.value = SUPPORT_EMAIL;
            textarea.style.position = "fixed";
            textarea.style.opacity = "0";
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand("copy");
            document.body.removeChild(textarea);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        }
    }, []);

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
                        Your Voice Matters
                    </motion.p>

                    <motion.h1
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-extrabold text-brand-black leading-[1.05] mb-8"
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={0.15}
                    >
                        Share Your
                        <br />
                        <span className="text-brand-red">Story</span>
                    </motion.h1>

                    <motion.p
                        className="text-lg md:text-xl text-brand-black/60 leading-relaxed max-w-2xl"
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={0.3}
                    >
                        Every story told is a step toward dismantling the silence. Reach
                        out to us directly — your message is confidential, encrypted, and
                        handled with the deepest respect.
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
          SAFETY DISCLAIMER
          ═══════════════════════════════════════════════ */}
            <section className="px-6 md:px-16 lg:px-24 pb-8">
                <AnimatedSection className="max-w-3xl mx-auto">
                    <div className="p-6 md:p-8 bg-brand-red/5 border-2 border-brand-red/30 rounded-lg">
                        <div className="flex items-start gap-4">
                            <AlertTriangle
                                className="h-7 w-7 text-brand-red shrink-0 mt-0.5"
                                strokeWidth={2}
                            />
                            <div>
                                <h2 className="text-lg font-serif font-bold text-brand-black mb-2">
                                    Important Safety Information
                                </h2>
                                <ul className="space-y-2 text-sm text-brand-black/70 leading-relaxed">
                                    <li className="flex items-start gap-2">
                                        <span className="text-brand-red font-bold mt-px">
                                            •
                                        </span>
                                        <span>
                                            <strong className="text-brand-black">
                                                Do not
                                            </strong>{" "}
                                            use your real name, location, or any
                                            identifying details in your message.
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-brand-red font-bold mt-px">
                                            •
                                        </span>
                                        <span>
                                            <strong className="text-brand-black">
                                                Do not
                                            </strong>{" "}
                                            name your perpetrator or include
                                            names of any other individuals.
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-brand-red font-bold mt-px">
                                            •
                                        </span>
                                        <span>
                                            If you are in{" "}
                                            <strong className="text-brand-red">
                                                immediate danger
                                            </strong>
                                            , close this page and call{" "}
                                            <strong className="text-brand-red">
                                                911
                                            </strong>
                                            .
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-brand-red font-bold mt-px">
                                            •
                                        </span>
                                        <span>
                                            Consider using a secure or private
                                            email address when reaching out for
                                            added protection.
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>
            </section>

            {/* ═══════════════════════════════════════════════
          HOW IT WORKS — 3-Step Process
          ═══════════════════════════════════════════════ */}
            <section className="section-padding bg-brand-white">
                <AnimatedSection className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <p className="text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-brand-red mb-4">
                            Simple &amp; Secure
                        </p>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-black">
                            How It Works
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                        {STEPS.map((step, index) => (
                            <AnimatedSection
                                key={step.number}
                                delay={index * 0.15}
                            >
                                <div className="relative text-center md:text-left">
                                    {/* Step number */}
                                    <span className="block font-serif font-black text-6xl md:text-7xl text-brand-red/10 leading-none mb-4">
                                        {step.number}
                                    </span>
                                    <h3 className="text-lg md:text-xl font-serif font-bold text-brand-black mb-3">
                                        {step.title}
                                    </h3>
                                    <p className="text-sm md:text-base text-brand-black/60 leading-relaxed">
                                        {step.description}
                                    </p>

                                    {/* Connector line (hidden on mobile, hidden on last item) */}
                                    {index < STEPS.length - 1 && (
                                        <div
                                            className="hidden md:block absolute top-8 -right-6 lg:-right-8 w-8 lg:w-12 h-px bg-brand-red/20"
                                            aria-hidden="true"
                                        />
                                    )}
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </AnimatedSection>
            </section>

            {/* ═══════════════════════════════════════════════
          PRIMARY CTA — The Email Button
          ═══════════════════════════════════════════════ */}
            <section className="section-padding">
                <AnimatedSection className="max-w-3xl mx-auto">
                    <div className="text-center">
                        <div className="mb-10">
                            <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-black mb-4">
                                Ready When You Are
                            </h2>
                            <p className="text-base md:text-lg text-brand-black/60 leading-relaxed max-w-xl mx-auto">
                                There is no rush and no pressure. When you are
                                ready, your story will be received with care.
                            </p>
                        </div>

                        {/* Main CTA Button */}
                        <a
                            href={MAILTO_LINK}
                            id="share-story-cta"
                            className="group inline-flex items-center gap-3 px-10 py-5 bg-brand-black text-white font-semibold text-sm md:text-base tracking-wide uppercase rounded-md hover:bg-brand-red transition-all duration-300 focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                        >
                            <Mail className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                            Open Email &amp; Share Your Story
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </a>

                        {/* Email address display + copy */}
                        <div className="mt-8 flex flex-col items-center gap-3">
                            <p className="text-xs text-brand-black/40 uppercase tracking-widest font-semibold">
                                Or email us directly at
                            </p>
                            <div className="inline-flex items-center gap-2 px-5 py-3 bg-brand-black/[0.03] border border-brand-black/10 rounded-md">
                                <Mail className="h-4 w-4 text-brand-red shrink-0" />
                                <span className="text-sm md:text-base font-medium text-brand-black tracking-wide select-all">
                                    {SUPPORT_EMAIL}
                                </span>
                                <button
                                    type="button"
                                    onClick={handleCopyEmail}
                                    className="ml-2 p-1.5 rounded-md text-brand-black/40 hover:text-brand-red hover:bg-brand-red/5 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-1"
                                    aria-label="Copy email address to clipboard"
                                    title="Copy email address"
                                >
                                    {copied ? (
                                        <Check className="h-4 w-4 text-green-600" />
                                    ) : (
                                        <Copy className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                            {/* Copy confirmation */}
                            <div
                                className={`text-xs font-medium transition-all duration-300 ${
                                    copied
                                        ? "text-green-600 opacity-100 translate-y-0"
                                        : "text-transparent opacity-0 -translate-y-1"
                                }`}
                                aria-live="polite"
                            >
                                ✓ Copied to clipboard
                            </div>
                        </div>
                    </div>
                </AnimatedSection>
            </section>

            {/* ═══════════════════════════════════════════════
          TRUST SIGNALS — Security & Privacy Grid
          ═══════════════════════════════════════════════ */}
            <section className="section-padding bg-brand-white">
                <AnimatedSection className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <p className="text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-brand-red mb-4">
                            Your Safety First
                        </p>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-black">
                            Why Email Is the Safest Way
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10">
                        {TRUST_SIGNALS.map((signal, index) => (
                            <AnimatedSection
                                key={signal.title}
                                delay={index * 0.1}
                            >
                                <div className="flex items-start gap-5 p-6 md:p-8 border-2 border-brand-black/[0.06] rounded-lg hover:border-brand-red/30 transition-colors duration-300">
                                    <div className="shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-brand-red/[0.06]">
                                        <signal.icon
                                            className="h-5 w-5 text-brand-red"
                                            strokeWidth={1.8}
                                        />
                                    </div>
                                    <div>
                                        <h3 className="text-base md:text-lg font-serif font-bold text-brand-black mb-2">
                                            {signal.title}
                                        </h3>
                                        <p className="text-sm text-brand-black/60 leading-relaxed">
                                            {signal.description}
                                        </p>
                                    </div>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </AnimatedSection>
            </section>

            {/* ═══════════════════════════════════════════════
          EDITORIAL QUOTE + SECONDARY CTA
          ═══════════════════════════════════════════════ */}
            <section className="section-padding">
                <AnimatedSection className="max-w-3xl mx-auto text-center">
                    <blockquote className="editorial-quote text-left md:text-center border-l-4 md:border-l-0 md:border-t-4 md:border-brand-red md:pt-8 md:pl-0">
                        &ldquo;Silence protects the perpetrator. Every story
                        told shifts the weight of shame back to where it
                        belongs.&rdquo;
                    </blockquote>

                    <div className="mt-12 flex flex-col items-center gap-4">
                        <a
                            href={MAILTO_LINK}
                            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-brand-black text-brand-black font-semibold text-sm tracking-wide uppercase rounded-md hover:bg-brand-black hover:text-white transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
                        >
                            <Mail className="h-4 w-4" />
                            Send Us Your Story
                            <ArrowRight className="h-4 w-4" />
                        </a>
                    </div>

                    {/* Security footer */}
                    <div className="flex items-center justify-center gap-2 mt-10 text-brand-black/25">
                        <ShieldCheck className="h-4 w-4" />
                        <p className="text-xs">
                            All communications are secured via ProtonMail
                            end-to-end encryption.
                        </p>
                    </div>
                </AnimatedSection>
            </section>

            {/* ═══════════════════════════════════════════════
          BOTTOM NAV — Continue Exploring
          ═══════════════════════════════════════════════ */}
            <section className="px-6 md:px-16 lg:px-24 pb-16 md:pb-24">
                <AnimatedSection className="max-w-3xl mx-auto">
                    <div className="border-t-2 border-brand-black/10 pt-12">
                        <p className="text-xs font-semibold tracking-[0.3em] uppercase text-brand-black/40 mb-6 text-center">
                            Continue Exploring
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                href="/find-support"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-black/60 hover:text-brand-red transition-colors duration-300"
                            >
                                Find Support Resources
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                            <span
                                className="hidden sm:block text-brand-black/20"
                                aria-hidden="true"
                            >
                                |
                            </span>
                            <Link
                                href="/know-the-law"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-black/60 hover:text-brand-red transition-colors duration-300"
                            >
                                Know Your Rights
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </AnimatedSection>
            </section>
        </>
    );
}
