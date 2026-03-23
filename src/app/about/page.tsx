/* ═══════════════════════════════════════════════════════════
   ABOUT THE FOUNDER — Feature Magazine Article
   
   The definitive narrative page: the full story of "J",
   the landmark case, and the meaning behind CENSORED.
   
   Layout: Editorial long-form with generous whitespace,
   blockquotes with red left-borders, and staggered reveals.
   ═══════════════════════════════════════════════════════════ */

"use client";

import AnimatedSection from "@/components/AnimatedSection";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

/* ── Reusable fade variant ─────────────────────────────── */
const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, delay, ease: [0.25, 0.4, 0.25, 1] },
    }),
};

export default function AboutPage() {
    return (
        <>
            {/* ═══════════════════════════════════════════════
          HERO — Editorial Title Spread
          ═══════════════════════════════════════════════ */}
            <section className="section-padding min-h-[60vh] flex flex-col justify-center">
                <div className="max-w-4xl mx-auto">
                    {/* Kicker / Eyebrow */}
                    <motion.p
                        className="text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-brand-red mb-6"
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={0}
                    >
                        The Story Behind the Movement
                    </motion.p>

                    {/* Main headline */}
                    <motion.h1
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-extrabold text-brand-black leading-[1.05] mb-8"
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={0.15}
                    >
                        A Survivor Who Refused
                        <br />
                        <span className="text-brand-red">to Be Silenced</span>
                    </motion.h1>

                    {/* Lede */}
                    <motion.p
                        className="text-lg md:text-xl text-brand-black/60 leading-relaxed max-w-2xl"
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={0.3}
                    >
                        In 2021, a woman known as &ldquo;J&rdquo; had intimate images of her distributed
                        without her consent. What her perpetrator intended as an act of control
                        became the catalyst for a legal landmark and a national advocacy movement.
                    </motion.p>

                    {/* Editorial rule */}
                    <motion.div
                        className="mt-10 w-20 h-[3px] bg-brand-red"
                        initial={{ scaleX: 0, originX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                    />
                </div>
            </section>

            {/* ═══════════════════════════════════════════════
          SECTION 1 — The Beginning
          ═══════════════════════════════════════════════ */}
            <section className="section-padding bg-brand-white">
                <AnimatedSection className="max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-black mb-8">
                        Retirement Was Supposed to Be the Beginning
                    </h2>

                    <div className="space-y-6 text-base md:text-lg text-brand-black/70 leading-relaxed">
                        <p>
                            At 50, J had built a career, raised a family, and earned the right to rest.
                            Retirement was not the end of a story — it was the opening chapter of the next one.
                            But in 2021, that chapter was hijacked by an unconscionable act of betrayal.
                        </p>

                        <p>
                            Intimate images — images that were never meant for public eyes — were distributed
                            without her knowledge or consent. The perpetrator believed that this violation
                            would shame her into silence. That the exposure would break her. That fear would
                            keep her quiet.
                        </p>

                        <blockquote className="editorial-quote my-10">
                            &ldquo;He thought he was destroying me. What he actually did was hand me the
                            blueprints for everything I was about to build.&rdquo;
                        </blockquote>

                        <p>
                            J did not retreat. She did not hide. She chose to fight — not just for herself,
                            but for every person who has ever been told that the shame of this crime belongs
                            to them. It does not. It never did.
                        </p>
                    </div>
                </AnimatedSection>
            </section>

            {/* ═══════════════════════════════════════════════
          SECTION 2 — The Landmark Case
          ═══════════════════════════════════════════════ */}
            <section className="section-padding">
                <AnimatedSection className="max-w-3xl mx-auto">
                    <p className="text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-brand-red mb-4">
                        Supreme Court of Newfoundland &amp; Labrador
                    </p>

                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-black mb-8">
                        The Landmark Civil Summary Judgment
                    </h2>

                    <div className="space-y-6 text-base md:text-lg text-brand-black/70 leading-relaxed">
                        <p>
                            J&apos;s case became a civil summary judgment in the{" "}
                            <strong className="text-brand-black">
                                Supreme Court of Newfoundland and Labrador
                            </strong>
                            . In a jurisdiction where these cases rarely see the inside of a courtroom,
                            this decision sent an unmistakable signal: the non-consensual distribution of
                            intimate images carries real, enforceable consequences.
                        </p>

                        <p>
                            The judgment did more than vindicate one survivor. It established a concrete
                            legal precedent — demonstrating that the civil courts are a viable and powerful
                            path to justice for NCDII survivors across Canada. The perpetrator was held
                            accountable. A dollar figure was placed on the damage caused. And the court
                            made it unambiguously clear: this conduct is not tolerated.
                        </p>

                        <blockquote className="editorial-quote my-10">
                            &ldquo;Instead of silencing me, it ignited a movement. Every survivor who
                            speaks their truth dismantles the shame that never belonged to them.&rdquo;
                        </blockquote>

                        <p>
                            For a full breakdown of the legal details and what this precedent means for
                            future cases, visit{" "}
                            <Link
                                href="/the-precedent"
                                className="text-brand-red font-semibold hover:underline underline-offset-4 transition-colors"
                            >
                                The Legal Precedent
                            </Link>
                            .
                        </p>
                    </div>
                </AnimatedSection>
            </section>

            {/* ═══════════════════════════════════════════════
          SECTION 3 — The CENSORED Logo
          ═══════════════════════════════════════════════ */}
            <section className="section-padding bg-brand-white">
                <AnimatedSection className="max-w-3xl mx-auto">
                    <p className="text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-brand-red mb-4">
                        The Meaning of the Brand
                    </p>

                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-black mb-8">
                        Why &ldquo;CENSORED&rdquo;?
                    </h2>

                    <div className="space-y-6 text-base md:text-lg text-brand-black/70 leading-relaxed">
                        <p>
                            The name is not random. It is radical reclamation.
                        </p>

                        <p>
                            In J&apos;s case, the perpetrator used a{" "}
                            <strong className="text-brand-black">unique physical identifier</strong> — a
                            distinctive tattoo — to tie the intimate images directly to her identity.
                            Even with her face cropped out of the images, this tattoo became the weapon
                            used against her. It was the thing that made the images undeniably{" "}
                            <em>hers</em>.
                        </p>

                        {/* Visual representation of the logo concept */}
                        <div className="my-12 py-10 px-8 border-2 border-brand-black/10 rounded-lg text-center">
                            <div className="relative inline-block">
                                <div className="absolute inset-0 flex items-center pointer-events-none" aria-hidden="true">
                                    <div className="w-full h-[4px] bg-brand-red" />
                                </div>
                                <span className="relative font-serif font-black text-4xl md:text-5xl tracking-[0.15em] uppercase">
                                    <span className="text-brand-black">Cens</span>
                                    <span className="text-brand-red mx-1">✦</span>
                                    <span className="text-brand-red">red</span>
                                </span>
                            </div>
                            <p className="mt-4 text-sm text-brand-black/50 font-semibold tracking-widest uppercase">
                                #revengepornisacrime
                            </p>
                        </div>

                        <p>
                            The CENSORED logo takes that exact identifier — the compass rose tattoo — and
                            places it dead center. Then it strikes a red line through it. The very thing
                            that was weaponized against her is now{" "}
                            <strong className="text-brand-black">
                                reclaimed, recontextualized, and worn as armour
                            </strong>
                            .
                        </p>

                        <p>
                            The red strike-through is not hiding anything. It is a declaration: you tried
                            to use this against me. Now it is mine. The word &ldquo;CENSORED&rdquo; itself
                            confronts the act — calling it what it is, while simultaneously asserting
                            that the survivor defines the narrative, not the perpetrator.
                        </p>

                        <blockquote className="editorial-quote my-10">
                            &ldquo;They tried to make my body a source of shame. I turned their weapon
                            into my logo.&rdquo;
                        </blockquote>
                    </div>
                </AnimatedSection>
            </section>

            {/* ═══════════════════════════════════════════════
          SECTION 4 — The Mission Forward
          ═══════════════════════════════════════════════ */}
            <section className="section-padding">
                <AnimatedSection className="max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-black mb-6">
                        The Mission Continues
                    </h2>

                    <p className="text-base md:text-lg text-brand-black/60 leading-relaxed max-w-2xl mx-auto mb-10">
                        CENSORED exists because no survivor should have to navigate this alone. Through
                        legal education, community support, and relentless advocacy, we are building a
                        world where the shame of NCDII belongs solely to those who perpetrate it.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/know-the-law"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-black text-white font-semibold text-sm tracking-wide uppercase rounded-md hover:bg-brand-red transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
                        >
                            Know Your Rights
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                        <Link
                            href="/share-your-story"
                            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-brand-black text-brand-black font-semibold text-sm tracking-wide uppercase rounded-md hover:bg-brand-black hover:text-white transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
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
