/* ═══════════════════════════════════════════════════════════
   FIND SUPPORT — Resources & Lifelines
   
   High-contrast CTA cards organized by category.
   Each card includes a REAL, fully scannable QR code
   generated dynamically via qrcode.react.
   
   Categories:
     1. Tech Takedowns (image removal tools)
     2. NL Lifelines (Newfoundland & Labrador specific)
     3. National Guidance (Canada-wide)
   ═══════════════════════════════════════════════════════════ */

"use client";

import AnimatedSection from "@/components/AnimatedSection";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import type { Resource } from "@/types";
import { motion } from "framer-motion";
import {
    ArrowUpRight,
    Globe,
    Handshake,
    MapPin,
    MonitorSmartphone,
    Phone,
    Shield,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

/* ── Fade variant ──────────────────────────────────────── */
const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, delay, ease: [0.25, 0.4, 0.25, 1] },
    }),
};

/* ── Resource Data ─────────────────────────────────────── */
const RESOURCES: Resource[] = [
    /* ── Tech Takedowns ──────────────────────────────── */
    {
        id: "stopncii",
        name: "StopNCII.org",
        description:
            "Create a digital fingerprint (hash) of your intimate images so platforms can detect and remove them automatically — without ever uploading the image itself.",
        url: "https://stopncii.org",
        category: "tech-takedown",
    },
    {
        id: "takeitdown",
        name: "Take It Down",
        description:
            "A free service by NCMEC for people under 18 (or images taken when under 18) to remove nude or sexually explicit content from online platforms.",
        url: "https://takeitdown.ncmec.org",
        category: "tech-takedown",
    },
    /* ── NL Lifelines ────────────────────────────────── */
    {
        id: "journey-project",
        name: "The Journey Project",
        description:
            "Free legal information and support for survivors of sexual violence and intimate partner violence in Newfoundland and Labrador.",
        url: "https://www.mun.ca/journeyproject/",
        category: "nl-lifeline",
        phone: "709-864-2429",
    },
    {
        id: "victim-services-nl",
        name: "Victim Services NL",
        description:
            "Confidential support, information, and referrals for victims of crime in Newfoundland and Labrador, including assistance navigating the justice system.",
        url: "https://www.gov.nl.ca/jps/victim-services/",
        category: "nl-lifeline",
        phone: "1-888-357-2631",
    },
    {
        id: "rcmp-nl",
        name: "RCMP — Newfoundland & Labrador",
        description:
            "Report NCDII to the RCMP. If you are in immediate danger, call 911. For non-emergency reports, contact your local detachment.",
        url: "https://www.rcmp-grc.gc.ca/nl/",
        category: "nl-lifeline",
        phone: "911 (emergency)",
    },
    /* ── National Guidance ───────────────────────────── */
    {
        id: "needhelpnow",
        name: "NeedHelpNow.ca",
        description:
            "A Canadian resource from the Canadian Centre for Child Protection for teens dealing with online sexual exploitation, including help removing images.",
        url: "https://needhelpnow.ca",
        category: "national-guidance",
    },
    {
        id: "cybertip",
        name: "Cybertip.ca",
        description:
            "Canada's national tipline for reporting the online sexual exploitation of children. Also provides resources for educators, parents, and survivors.",
        url: "https://cybertip.ca",
        category: "national-guidance",
        phone: "1-866-658-9022",
    },
];

/* ── Category metadata ─────────────────────────────────── */
const CATEGORIES = [
    {
        key: "tech-takedown" as const,
        title: "Tech Takedowns",
        subtitle: "Remove your images from the internet",
        icon: MonitorSmartphone,
        borderColor: "border-brand-red",
    },
    {
        key: "nl-lifeline" as const,
        title: "Newfoundland & Labrador Lifelines",
        subtitle: "Local support for NL survivors",
        icon: MapPin,
        borderColor: "border-brand-black",
    },
    {
        key: "national-guidance" as const,
        title: "National Guidance",
        subtitle: "Canada-wide resources and reporting",
        icon: Handshake,
        borderColor: "border-brand-black/50",
    },
];

/* ── Resource Card with QR Code ────────────────────────── */
function ResourceCard({ resource }: { resource: Resource }) {
    return (
        <Card className="h-full border-2 border-brand-black/10 hover:border-brand-red hover:shadow-lg transition-all duration-300 group">
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                        <CardTitle className="text-lg md:text-xl group-hover:text-brand-red transition-colors">
                            {resource.name}
                        </CardTitle>
                        {resource.phone && (
                            <p className="flex items-center gap-1.5 mt-1.5 text-sm font-semibold text-brand-red">
                                <Phone className="h-3.5 w-3.5" />
                                {resource.phone}
                            </p>
                        )}
                    </div>
                    {/* QR Code — fully functional, scannable */}
                    <div className="flex-shrink-0 p-2 bg-white border border-brand-black/10 rounded-md">
                        <QRCodeSVG
                            value={resource.url}
                            size={72}
                            bgColor="#ffffff"
                            fgColor="#09090B"
                            level="M"
                            includeMargin={false}
                        />
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <CardDescription className="text-sm md:text-base leading-relaxed mb-4">
                    {resource.description}
                </CardDescription>
                <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red hover:underline underline-offset-4 transition-colors"
                >
                    <Globe className="h-3.5 w-3.5" />
                    Visit Website
                    <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
            </CardContent>
        </Card>
    );
}

export default function FindSupportPage() {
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
                        Resources &amp; Lifelines
                    </motion.p>

                    <motion.h1
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-extrabold text-brand-black leading-[1.05] mb-8"
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={0.15}
                    >
                        Find
                        <br />
                        <span className="text-brand-red">Support</span>
                    </motion.h1>

                    <motion.p
                        className="text-lg md:text-xl text-brand-black/60 leading-relaxed max-w-2xl"
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={0.3}
                    >
                        You are not alone. Below are verified organizations, technology tools, and
                        lifelines — both in Newfoundland &amp; Labrador and across Canada — that can
                        help you take action.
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
          EMERGENCY BANNER
          ═══════════════════════════════════════════════ */}
            <section className="px-6 md:px-16 lg:px-24">
                <AnimatedSection className="max-w-5xl mx-auto">
                    <div className="flex items-center gap-4 p-6 md:p-8 bg-brand-red/5 border-2 border-brand-red/20 rounded-lg">
                        <Shield className="h-8 w-8 text-brand-red shrink-0" strokeWidth={1.5} />
                        <div>
                            <p className="font-semibold text-brand-black text-base">
                                In immediate danger?
                            </p>
                            <p className="text-sm text-brand-black/60 mt-0.5">
                                Call <strong className="text-brand-red">911</strong> immediately. If you are
                                being sextorted, do not comply with demands — contact police right away.
                            </p>
                        </div>
                    </div>
                </AnimatedSection>
            </section>

            {/* ═══════════════════════════════════════════════
          RESOURCE SECTIONS
          ═══════════════════════════════════════════════ */}
            {CATEGORIES.map((category) => {
                const items = RESOURCES.filter((r) => r.category === category.key);
                return (
                    <section key={category.key} className="section-padding">
                        <AnimatedSection className="max-w-5xl mx-auto">
                            {/* Category Header */}
                            <div className="flex items-center gap-3 mb-3">
                                <category.icon className="h-6 w-6 text-brand-red" strokeWidth={1.5} />
                                <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-black">
                                    {category.title}
                                </h2>
                            </div>
                            <p className="text-base text-brand-black/50 mb-10">
                                {category.subtitle}
                            </p>

                            {/* Resource Cards */}
                            <motion.div
                                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-60px" }}
                                variants={{
                                    hidden: { opacity: 0 },
                                    visible: {
                                        opacity: 1,
                                        transition: { staggerChildren: 0.1, delayChildren: 0.1 },
                                    },
                                }}
                            >
                                {items.map((resource) => (
                                    <motion.div
                                        key={resource.id}
                                        variants={{
                                            hidden: { opacity: 0, y: 25 },
                                            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                                        }}
                                    >
                                        <ResourceCard resource={resource} />
                                    </motion.div>
                                ))}
                            </motion.div>
                        </AnimatedSection>
                    </section>
                );
            })}

            {/* ═══════════════════════════════════════════════
          QR CODE NOTE
          ═══════════════════════════════════════════════ */}
            <section className="px-6 md:px-16 lg:px-24 pb-16 md:pb-24">
                <div className="max-w-5xl mx-auto text-center">
                    <p className="text-xs text-brand-black/30 font-medium">
                        Each resource card includes a scannable QR code. Open your phone&apos;s camera and
                        point it at any QR code above to visit the resource directly on your mobile device.
                    </p>
                </div>
            </section>
        </>
    );
}
