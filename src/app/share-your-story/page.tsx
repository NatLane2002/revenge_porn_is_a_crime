/* ═══════════════════════════════════════════════════════════
   SHARE YOUR STORY — Secure Submission Form
   
   Strict validation via Zod + React Hook Form.
   Abstracted server action for future DB drop-in.
   
   Sections:
     1. Safety disclaimer (red alert banner)
     2. The form (Alias, Optional Email, Story)
     3. Consent checkbox (mandatory)
   
   Validation Rules (STRICT):
     - Alias: 2–50 characters, required
     - Email: optional, but if provided must be valid format
     - Story: 10–5,000 characters, required
     - Consent: must be checked
   ═══════════════════════════════════════════════════════════ */

"use client";

import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitStory } from "@/lib/actions";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
    AlertTriangle,
    CheckCircle2,
    Loader2,
    Lock,
    Send,
    ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

/* ── Validation Schema (STRICT) ────────────────────────── */
const storySchema = z.object({
    alias: z
        .string()
        .min(2, "Alias must be at least 2 characters.")
        .max(50, "Alias must be 50 characters or fewer.")
        .regex(
            /^[a-zA-Z0-9\s\-_.]+$/,
            "Alias can only contain letters, numbers, spaces, hyphens, underscores, and periods."
        ),
    email: z
        .string()
        .email("Please enter a valid email address.")
        .max(254, "Email must be 254 characters or fewer.")
        .or(z.literal(""))
        .optional(),
    story: z
        .string()
        .min(10, "Your story must be at least 10 characters.")
        .max(5000, "Your story must be 5,000 characters or fewer."),
    consent: z.literal(true, {
        errorMap: () => ({
            message: "You must agree to anonymous publication to submit.",
        }),
    }),
});

type StoryFormData = z.infer<typeof storySchema>;

/* ── Fade variant ──────────────────────────────────────── */
const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, delay, ease: [0.25, 0.4, 0.25, 1] },
    }),
};

export default function ShareYourStoryPage() {
    const [submitState, setSubmitState] = useState<
        "idle" | "submitting" | "success" | "error"
    >("idle");
    const [submitMessage, setSubmitMessage] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
        setValue,
        reset,
    } = useForm<StoryFormData>({
        resolver: zodResolver(storySchema),
        defaultValues: {
            alias: "",
            email: "",
            story: "",
            consent: undefined,
        },
    });

    /* Watch story length for character counter */
    const storyValue = watch("story", "");
    const consentValue = watch("consent");

    /* ── Form submission handler ─────────────────────────── */
    const onSubmit = async (data: StoryFormData) => {
        setSubmitState("submitting");

        try {
            const result = await submitStory({
                alias: data.alias,
                email: data.email || undefined,
                story: data.story,
                consentToPublish: data.consent,
            });

            if (result.success) {
                setSubmitState("success");
                setSubmitMessage(result.message);
                reset();
            } else {
                setSubmitState("error");
                setSubmitMessage(result.message);
            }
        } catch {
            setSubmitState("error");
            setSubmitMessage("An unexpected error occurred. Please try again later.");
        }
    };

    return (
        <>
            {/* ═══════════════════════════════════════════════
          HERO
          ═══════════════════════════════════════════════ */}
            <section className="section-padding min-h-[45vh] flex flex-col justify-center">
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
                        Every story told is a step toward dismantling the silence. Your submission
                        is anonymous, secure, and handled with the utmost care.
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
                <AnimatedSection className="max-w-2xl mx-auto">
                    <div className="p-6 md:p-8 bg-brand-red/5 border-2 border-brand-red/30 rounded-lg">
                        <div className="flex items-start gap-4">
                            <AlertTriangle className="h-7 w-7 text-brand-red shrink-0 mt-0.5" strokeWidth={2} />
                            <div>
                                <h2 className="text-lg font-serif font-bold text-brand-black mb-2">
                                    Important Safety Information
                                </h2>
                                <ul className="space-y-2 text-sm text-brand-black/70 leading-relaxed">
                                    <li className="flex items-start gap-2">
                                        <span className="text-brand-red font-bold mt-px">•</span>
                                        <span>
                                            <strong className="text-brand-black">Do not</strong> use your real name,
                                            location, or any identifying details in your submission.
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-brand-red font-bold mt-px">•</span>
                                        <span>
                                            <strong className="text-brand-black">Do not</strong> name your perpetrator
                                            or include names of any other individuals.
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-brand-red font-bold mt-px">•</span>
                                        <span>
                                            If you are in <strong className="text-brand-red">immediate danger</strong>,
                                            close this page and call <strong className="text-brand-red">911</strong>.
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-brand-red font-bold mt-px">•</span>
                                        <span>
                                            Your email is optional and will only be used if we need to follow up.
                                            It will never be published.
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>
            </section>

            {/* ═══════════════════════════════════════════════
          THE FORM
          ═══════════════════════════════════════════════ */}
            <section className="section-padding pt-8">
                <AnimatedSection className="max-w-2xl mx-auto">
                    {/* Security assurance */}
                    <div className="flex items-center gap-2 mb-8 text-brand-black/40">
                        <Lock className="h-4 w-4" />
                        <p className="text-xs font-semibold tracking-widest uppercase">
                            Secure &amp; Anonymous Submission
                        </p>
                    </div>

                    <AnimatePresence mode="wait">
                        {submitState === "success" ? (
                            /* ── Success State ────────────────────────── */
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="py-20 text-center"
                            >
                                <CheckCircle2 className="h-16 w-16 text-green-600 mx-auto mb-6" strokeWidth={1.5} />
                                <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-black mb-4">
                                    Thank You for Your Courage
                                </h2>
                                <p className="text-base text-brand-black/60 leading-relaxed max-w-md mx-auto mb-8">
                                    {submitMessage}
                                </p>
                                <Button
                                    variant="outline"
                                    onClick={() => setSubmitState("idle")}
                                    className="text-sm uppercase tracking-wide"
                                >
                                    Submit Another Story
                                </Button>
                            </motion.div>
                        ) : (
                            /* ── Form State ──────────────────────────── */
                            <motion.form
                                key="form"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onSubmit={handleSubmit(onSubmit)}
                                className="space-y-8"
                                noValidate
                            >
                                {/* Error banner */}
                                {submitState === "error" && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-4 bg-brand-red/5 border border-brand-red/30 rounded-md"
                                    >
                                        <p className="text-sm text-brand-red font-medium">{submitMessage}</p>
                                    </motion.div>
                                )}

                                {/* ── Alias Field ────────────────────────── */}
                                <div className="space-y-2">
                                    <Label htmlFor="alias">
                                        Alias <span className="text-brand-red">*</span>
                                    </Label>
                                    <Input
                                        id="alias"
                                        placeholder="Choose a pseudonym (e.g., Survivor2024, AnonymousWarrior)"
                                        maxLength={50}
                                        {...register("alias")}
                                        aria-invalid={!!errors.alias}
                                        aria-describedby={errors.alias ? "alias-error" : undefined}
                                    />
                                    {errors.alias && (
                                        <p id="alias-error" className="text-sm text-brand-red font-medium" role="alert">
                                            {errors.alias.message}
                                        </p>
                                    )}
                                    <p className="text-xs text-brand-black/30">
                                        2–50 characters. Letters, numbers, spaces, hyphens, underscores, and periods only.
                                    </p>
                                </div>

                                {/* ── Email Field (Optional) ──────────────── */}
                                <div className="space-y-2">
                                    <Label htmlFor="email">
                                        Email <span className="text-brand-black/30 font-normal">(optional)</span>
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="Only if you'd like us to follow up (never published)"
                                        maxLength={254}
                                        {...register("email")}
                                        aria-invalid={!!errors.email}
                                        aria-describedby={errors.email ? "email-error" : undefined}
                                    />
                                    {errors.email && (
                                        <p id="email-error" className="text-sm text-brand-red font-medium" role="alert">
                                            {errors.email.message}
                                        </p>
                                    )}
                                </div>

                                {/* ── Story Field ─────────────────────────── */}
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="story">
                                            Your Story <span className="text-brand-red">*</span>
                                        </Label>
                                        <span
                                            className={`text-xs font-medium transition-colors ${storyValue.length > 4800
                                                    ? "text-brand-red"
                                                    : storyValue.length > 4000
                                                        ? "text-yellow-600"
                                                        : "text-brand-black/30"
                                                }`}
                                        >
                                            {storyValue.length.toLocaleString()} / 5,000
                                        </span>
                                    </div>
                                    <Textarea
                                        id="story"
                                        placeholder="Share your experience in your own words. Remember: do not include real names, specific locations, or identifying details."
                                        rows={8}
                                        maxLength={5000}
                                        {...register("story")}
                                        aria-invalid={!!errors.story}
                                        aria-describedby={errors.story ? "story-error" : "story-hint"}
                                    />
                                    {errors.story ? (
                                        <p id="story-error" className="text-sm text-brand-red font-medium" role="alert">
                                            {errors.story.message}
                                        </p>
                                    ) : (
                                        <p id="story-hint" className="text-xs text-brand-black/30">
                                            Minimum 10 characters. Maximum 5,000 characters.
                                        </p>
                                    )}
                                </div>

                                {/* ── Consent Checkbox ────────────────────── */}
                                <div className="space-y-2">
                                    <div className="flex items-start gap-3 p-5 border-2 border-brand-black/10 rounded-lg hover:border-brand-black/20 transition-colors">
                                        <Checkbox
                                            id="consent"
                                            checked={consentValue === true}
                                            onCheckedChange={(checked) => {
                                                setValue("consent", checked === true ? true : (undefined as unknown as true), {
                                                    shouldValidate: true,
                                                });
                                            }}
                                            aria-describedby={errors.consent ? "consent-error" : undefined}
                                        />
                                        <Label
                                            htmlFor="consent"
                                            className="text-sm text-brand-black/70 leading-relaxed cursor-pointer font-normal"
                                        >
                                            I understand that my submission may be published anonymously on this
                                            website to help other survivors. I confirm that I have not included any
                                            real names, specific locations, or identifying information in my story.{" "}
                                            <span className="text-brand-red font-semibold">Required *</span>
                                        </Label>
                                    </div>
                                    {errors.consent && (
                                        <p id="consent-error" className="text-sm text-brand-red font-medium" role="alert">
                                            {errors.consent.message}
                                        </p>
                                    )}
                                </div>

                                {/* ── Submit Button ───────────────────────── */}
                                <div className="pt-4">
                                    <Button
                                        type="submit"
                                        disabled={submitState === "submitting"}
                                        variant="destructive"
                                        size="lg"
                                        className="w-full sm:w-auto text-sm uppercase tracking-wide"
                                    >
                                        {submitState === "submitting" ? (
                                            <>
                                                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                                Submitting Securely…
                                            </>
                                        ) : (
                                            <>
                                                <Send className="h-4 w-4 mr-2" />
                                                Submit Your Story
                                            </>
                                        )}
                                    </Button>
                                </div>

                                {/* Security footer */}
                                <div className="flex items-center gap-2 pt-4 text-brand-black/25">
                                    <ShieldCheck className="h-4 w-4" />
                                    <p className="text-xs">
                                        Your submission is processed securely. We never share personal information.
                                    </p>
                                </div>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </AnimatedSection>
            </section>
        </>
    );
}
