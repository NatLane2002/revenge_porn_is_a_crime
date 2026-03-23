/* ═══════════════════════════════════════════════════════════
   Sticky Header with Glassmorphism
   - Backdrop-blur glass effect on scroll
   - Desktop: horizontal nav with animated underlines
   - Mobile: hamburger menu using Shadcn Sheet
   ═══════════════════════════════════════════════════════════ */

"use client";

import Logo from "@/components/Logo";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import type { NavLink } from "@/types";
import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Primary navigation links */
const NAV_LINKS: NavLink[] = [
    { label: "Home", href: "/" },
    { label: "Know The Law", href: "/know-the-law" },
    { label: "The Legal Precedent", href: "/the-precedent" },
    { label: "Find Support", href: "/find-support" },
    { label: "Share Your Story", href: "/share-your-story" },
];

export default function Header() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    /* Track scroll position for glassmorphism intensity */
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={`sticky top-0 z-40 w-full transition-all duration-300 ${scrolled
                    ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-brand-black/5"
                    : "bg-transparent"
                }`}
        >
            <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between px-6 md:px-8">
                {/* ── Logo ──────────────────────────────────── */}
                <Logo showTagline={false} />

                {/* ── Desktop Navigation ───────────────────── */}
                <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`nav-underline text-sm font-medium tracking-wide uppercase transition-colors ${pathname === link.href
                                    ? "text-brand-red"
                                    : "text-brand-black/70 hover:text-brand-black"
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* ── Mobile Hamburger ─────────────────────── */}
                <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                    <SheetTrigger asChild>
                        <button
                            className="lg:hidden flex items-center justify-center h-10 w-10 rounded-md hover:bg-brand-black/5 transition-colors"
                            aria-label="Open navigation menu"
                        >
                            <Menu className="h-6 w-6 text-brand-black" />
                        </button>
                    </SheetTrigger>

                    <SheetContent side="right" className="w-[300px] pt-16">
                        <nav className="flex flex-col gap-6" aria-label="Mobile navigation">
                            {NAV_LINKS.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`text-lg font-medium tracking-wide uppercase transition-colors ${pathname === link.href
                                            ? "text-brand-red"
                                            : "text-brand-black/70 hover:text-brand-black"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>

                        {/* Tagline in mobile drawer */}
                        <div className="mt-auto pt-12 border-t border-brand-black/10">
                            <p className="text-xs text-brand-black/40 font-semibold tracking-widest uppercase">
                                #revengepornisacrime
                            </p>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </header>
    );
}
