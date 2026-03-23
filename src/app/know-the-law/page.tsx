/* ═══════════════════════════════════════════════════════════
   KNOW THE LAW — Education Page
   
   Accordion + Card layout to prevent walls of text.
   Three core sections:
     1. Definitions (NCDII + Sextortion)
     2. Shattering the "Cropped Face" Myth
     3. The Consequences for Perpetrators
   ═══════════════════════════════════════════════════════════ */

"use client";

import AnimatedSection from "@/components/AnimatedSection";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { motion } from "framer-motion";
import {
    AlertTriangle,
    ArrowRight,
    Ban,
    FileWarning,
    Fingerprint,
    Gavel,
    Home,
    Scale,
    ShieldAlert,
    Siren,
} from "lucide-react";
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

/* ── Consequence data ──────────────────────────────────── */
const CONSEQUENCES = [
    {
        icon: Siren,
        title: "Police Investigation",
        description:
            "Distribution of intimate images triggers a criminal investigation. Digital forensics will trace every share, screenshot, and upload.",
    },
    {
        icon: Home,
        title: "House Arrest & Bail Conditions",
        description:
            "Accused perpetrators face strict bail conditions including house arrest, device seizure, and no-contact orders with the victim.",
    },
    {
        icon: Gavel,
        title: "Criminal Record",
        description:
            "A conviction under Section 162.1 of the Criminal Code results in a permanent criminal record — affecting employment, travel, and future.",
    },
    {
        icon: Scale,
        title: "Civil Damages",
        description:
            "Survivors can pursue civil action for significant financial damages, including compensatory and punitive awards as demonstrated in the Supreme Court of NL.",
    },
    {
        icon: Ban,
        title: "Up to 5 Years Imprisonment",
        description:
            "The publication of an intimate image without consent is an indictable offence in Canada carrying a maximum sentence of five years.",
    },
    {
        icon: FileWarning,
        title: "Sex Offender Implications",
        description:
            "Depending on the circumstances and jurisdiction, perpetrators may face registration requirements and associated long-term consequences.",
    },
];

export default function KnowTheLawPage() {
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
                        Education &amp; Awareness
                    </motion.p>

                    <motion.h1
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-extrabold text-brand-black leading-[1.05] mb-8"
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={0.15}
                    >
                        The Reality
                        <br />
                        <span className="text-brand-red">&amp; The Law</span>
                    </motion.h1>

                    <motion.p
                        className="text-lg md:text-xl text-brand-black/60 leading-relaxed max-w-2xl"
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={0.3}
                    >
                        Canadian law is unequivocal: the non-consensual distribution of intimate
                        images is a criminal offence. Here&apos;s what every person needs to know — in
                        plain English.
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
          SECTION 1 — Definitions (Accordion)
          ═══════════════════════════════════════════════ */}
            <section className="section-padding bg-brand-white">
                <AnimatedSection className="max-w-3xl mx-auto">
                    <div className="flex items-center gap-3 mb-8">
                        <ShieldAlert className="h-7 w-7 text-brand-red" strokeWidth={1.5} />
                        <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-black">
                            Understanding the Terms
                        </h2>
                    </div>

                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="ncdii">
                            <AccordionTrigger>
                                What is Non-Consensual Distribution of Intimate Images (NCDII)?
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-4">
                                    <p>
                                        NCDII — sometimes inaccurately called &ldquo;revenge porn&rdquo; — is the act of
                                        sharing, posting, or distributing intimate or sexual images of another person
                                        <strong className="text-brand-black"> without their explicit consent</strong>.
                                    </p>
                                    <p>
                                        Under <strong className="text-brand-black">Section 162.1 of the Canadian
                                            Criminal Code</strong>, it is a criminal offence to knowingly publish, distribute,
                                        transmit, sell, make available, or advertise an intimate image of a person knowing
                                        that the person depicted did not give their consent, or being reckless as to whether
                                        that person gave their consent.
                                    </p>
                                    <p>
                                        The term &ldquo;revenge porn&rdquo; is misleading — it implies a motive of revenge and
                                        frames intimate images as pornography. In reality, the motivations are varied (control,
                                        extortion, humiliation) and the images are <em>private</em>, not pornographic. The
                                        correct legal and advocacy term is <strong className="text-brand-black">NCDII</strong>.
                                    </p>
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="sextortion">
                            <AccordionTrigger>
                                What is Sextortion?
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-4">
                                    <p>
                                        Sextortion is a form of blackmail in which someone threatens to distribute
                                        intimate images of you unless you comply with their demands. These demands
                                        can include money, additional images, sexual acts, or continued control over
                                        the victim.
                                    </p>
                                    <p>
                                        Sextortion is a <strong className="text-brand-black">criminal offence</strong> in
                                        Canada under extortion laws (Section 346 of the Criminal Code), carrying a maximum
                                        sentence of life imprisonment. It does not matter whether the perpetrator actually
                                        possesses the images — the act of threatening is itself the crime.
                                    </p>
                                    <p className="text-brand-red font-semibold">
                                        If you are being sextorted, do not comply with demands. Contact police immediately.
                                    </p>
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="consent">
                            <AccordionTrigger>
                                What Counts as &ldquo;Consent&rdquo; Under the Law?
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-4">
                                    <p>
                                        Consent to be photographed or recorded is{" "}
                                        <strong className="text-brand-black">not the same</strong> as consent to have
                                        those images shared or distributed. Consent must be explicit, informed, and
                                        specific to each act of distribution.
                                    </p>
                                    <p>
                                        Even if someone willingly shared an intimate image with a partner in a
                                        private context, that partner has <em>zero</em> legal right to share it
                                        with anyone else. The moment they do, they are committing a criminal offence.
                                    </p>
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="reporting">
                            <AccordionTrigger>
                                How Do I Report NCDII in Canada?
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-4">
                                    <p>
                                        Contact your <strong className="text-brand-black">local police service</strong> or
                                        the <strong className="text-brand-black">RCMP</strong> to file a criminal complaint.
                                        You can also use technology tools to have images removed — see our{" "}
                                        <Link
                                            href="/find-support"
                                            className="text-brand-red font-semibold hover:underline underline-offset-4"
                                        >
                                            Find Support
                                        </Link>{" "}
                                        page for removal tools like StopNCII.org and Take It Down.
                                    </p>
                                    <p>
                                        Document everything. Take screenshots (with timestamps) of the images,
                                        the distribution platform, and any communications from the perpetrator.
                                        This evidence is critical for both criminal and civil proceedings.
                                    </p>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </AnimatedSection>
            </section>

            {/* ═══════════════════════════════════════════════
          SECTION 2 — Shattering the "Cropped Face" Myth
          ═══════════════════════════════════════════════ */}
            <section className="section-padding">
                <AnimatedSection className="max-w-3xl mx-auto">
                    <div className="flex items-center gap-3 mb-8">
                        <Fingerprint className="h-7 w-7 text-brand-red" strokeWidth={1.5} />
                        <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-black">
                            Shattering the &ldquo;Cropped Face&rdquo; Myth
                        </h2>
                    </div>

                    {/* Bold pull-quote style */}
                    <div className="mb-10 p-8 md:p-12 bg-brand-black rounded-lg">
                        <p className="text-xl md:text-2xl lg:text-3xl font-serif font-bold text-white leading-snug">
                            &ldquo;If my face isn&apos;t in the image,
                            <br />
                            <span className="text-brand-red">they can&apos;t prove it&apos;s me.&rdquo;</span>
                        </p>
                        <p className="mt-4 text-base text-white/60 font-semibold tracking-widest uppercase">
                            — A dangerous and legally false assumption
                        </p>
                    </div>

                    <div className="space-y-6 text-base md:text-lg text-brand-black/70 leading-relaxed">
                        <p>
                            One of the most destructive myths surrounding NCDII is the belief that cropping
                            a face from an intimate image provides anonymity and legal protection to the
                            perpetrator. <strong className="text-brand-black">It does not.</strong>
                        </p>

                        <p>
                            Perpetrators weaponize <strong className="text-brand-black">unique physical
                                identifiers</strong> — characteristics that are as distinctive as a fingerprint:
                        </p>

                        <ul className="space-y-3 ml-4">
                            {[
                                "Tattoos — especially distinctive or custom designs",
                                "Birthmarks, scars, and moles in unique patterns",
                                "Piercings and body modifications",
                                "Distinctive jewellery worn in the images",
                                "Room details, backgrounds, and personal belongings visible in frame",
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <AlertTriangle className="h-5 w-5 text-brand-red shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>

                        <p>
                            In J&apos;s case, a <strong className="text-brand-black">compass rose tattoo</strong> was
                            used as the weapon to tie the images to her identity. The face was irrelevant.
                            The tattoo was proof enough. The court agreed.
                        </p>

                        <blockquote className="editorial-quote my-10">
                            &ldquo;They didn&apos;t need my face to identify me. They used my body against me.
                            The law saw through the same lie the perpetrator was counting on.&rdquo;
                        </blockquote>
                    </div>
                </AnimatedSection>
            </section>

            {/* ═══════════════════════════════════════════════
          SECTION 3 — The Consequences (Icon Grid)
          ═══════════════════════════════════════════════ */}
            <section className="section-padding bg-brand-white">
                <AnimatedSection className="max-w-5xl mx-auto">
                    <div className="text-center mb-14">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <Gavel className="h-7 w-7 text-brand-red" strokeWidth={1.5} />
                            <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-black">
                                The Consequences Are Real
                            </h2>
                        </div>
                        <p className="text-base md:text-lg text-brand-black/50 max-w-xl mx-auto">
                            Perpetrators face severe criminal and civil penalties. This is not theoretical —
                            these are the documented realities.
                        </p>
                    </div>

                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px" }}
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: { staggerChildren: 0.1, delayChildren: 0.2 },
                            },
                        }}
                    >
                        {CONSEQUENCES.map((item) => (
                            <motion.div
                                key={item.title}
                                variants={{
                                    hidden: { opacity: 0, y: 30 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                                }}
                            >
                                <Card className="h-full border-2 border-brand-black/10 hover:border-brand-red/50 transition-colors duration-300">
                                    <CardHeader>
                                        <item.icon
                                            className="h-8 w-8 text-brand-red mb-3"
                                            strokeWidth={1.5}
                                        />
                                        <CardTitle className="text-lg md:text-xl">
                                            {item.title}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm md:text-base text-brand-black/60 leading-relaxed">
                                            {item.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatedSection>
            </section>

            {/* ═══════════════════════════════════════════════
          CTA
          ═══════════════════════════════════════════════ */}
            <section className="section-padding">
                <AnimatedSection className="max-w-3xl mx-auto text-center">
                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-black mb-4">
                        Know Someone Who Needs This Information?
                    </h2>
                    <p className="text-base md:text-lg text-brand-black/50 mb-8 max-w-xl mx-auto">
                        Share this page. Knowledge is the first step toward justice.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/find-support"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-black text-white font-semibold text-sm tracking-wide uppercase rounded-md hover:bg-brand-red transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
                        >
                            Find Support
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                        <Link
                            href="/the-precedent"
                            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-brand-black text-brand-black font-semibold text-sm tracking-wide uppercase rounded-md hover:bg-brand-black hover:text-white transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
                        >
                            See the Precedent
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </AnimatedSection>
            </section>
        </>
    );
}
