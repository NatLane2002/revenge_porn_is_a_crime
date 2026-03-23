/* ═══════════════════════════════════════════════════════════
   Root Layout
   Loads Google Fonts (Playfair Display + Inter), sets metadata,
   wraps all pages in Header + QuickExit.
   ═══════════════════════════════════════════════════════════ */

import Header from "@/components/Header";
import QuickExit from "@/components/QuickExit";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

/* ── Font Loading ──────────────────────────────────────── */
const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
    display: "swap",
    weight: ["400", "700", "800", "900"],
});

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
    weight: ["300", "400", "500", "600", "700"],
});

/* ── SEO Metadata ─────────────────────────────────────── */
export const metadata: Metadata = {
    title: {
        default: "CENSORED — Revenge Porn Is A Crime",
        template: "%s | CENSORED",
    },
    description:
        "The non-consensual distribution of intimate images is a criminal offence. Learn the law, find support, and reclaim your narrative.",
    keywords: [
        "revenge porn",
        "NCDII",
        "non-consensual intimate images",
        "survivor advocacy",
        "cyber crime",
        "sextortion",
        "victim support",
        "Newfoundland Labrador",
    ],
    openGraph: {
        title: "CENSORED — Revenge Porn Is A Crime",
        description:
            "Breaking the silence on non-consensual distribution of intimate images. Know the law. Find support. Share your story.",
        type: "website",
        locale: "en_CA",
    },
};

/* ── Root Layout ──────────────────────────────────────── */
export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" data-scroll-behavior="smooth" className={`${playfair.variable} ${inter.variable}`}>
            <body className="min-h-screen bg-white font-sans antialiased">
                {/* Quick Exit — always visible, top layer */}
                <QuickExit />

                {/* Sticky glassmorphism header */}
                <Header />

                {/* Page content */}
                <main>{children}</main>

                {/* Footer */}
                <footer className="border-t border-brand-black/10 py-12 md:py-16">
                    <div className="mx-auto max-w-7xl px-6 md:px-8">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex flex-col items-center md:items-start gap-1">
                                <p className="text-sm font-semibold tracking-widest uppercase text-brand-black/60">
                                    #revengepornisacrime
                                </p>
                                <p className="text-xs text-brand-black/40">
                                    © {new Date().getFullYear()} CENSORED. All rights reserved.
                                </p>
                            </div>
                            <p className="text-xs text-brand-black/40 max-w-md text-center md:text-right">
                                If you are in immediate danger, call <strong className="text-brand-red">911</strong>.
                                Press <kbd className="inline-flex items-center rounded border border-brand-black/20 bg-brand-black/5 px-1.5 py-0.5 text-[10px] font-mono">ESC</kbd> to
                                leave this site quickly.
                            </p>
                        </div>
                    </div>
                </footer>
            </body>
        </html>
    );
}
