/* ═══════════════════════════════════════════════════════════
   CENSORED Logo Component
   Renders the brand logo: "CENS✦RED" with a red strike-through
   and compass star, matching the provided logo art.
   ═══════════════════════════════════════════════════════════ */

import Link from "next/link";

interface LogoProps {
    className?: string;
    showTagline?: boolean;
}

export default function Logo({ className = "", showTagline = true }: LogoProps) {
    return (
        <Link
            href="/"
            className={`group flex flex-col items-start ${className}`}
            aria-label="CENSORED — Revenge Porn Is A Crime — Home"
        >
            {/* ── Main Logo Mark ─────────────────────────── */}
            <div className="relative flex items-center">
                {/* The strike-through bar */}
                <div className="absolute inset-0 flex items-center pointer-events-none" aria-hidden="true">
                    <div className="w-full h-[3px] bg-brand-red" />
                </div>

                {/* Logo text */}
                <span className="relative font-serif font-black text-2xl md:text-3xl tracking-[0.15em] uppercase">
                    <span className="text-brand-black">Cens</span>
                    {/* Compass star separator */}
                    <span className="inline-flex items-center justify-center mx-0.5 text-brand-red" aria-hidden="true">
                        ✦
                    </span>
                    <span className="text-brand-red">red</span>
                </span>
            </div>

            {/* ── Tagline ────────────────────────────────── */}
            {showTagline && (
                <span className="text-[10px] md:text-xs font-sans font-semibold tracking-[0.2em] uppercase text-brand-black/60 mt-0.5 group-hover:text-brand-red transition-colors">
                    #revengepornisacrime
                </span>
            )}
        </Link>
    );
}
