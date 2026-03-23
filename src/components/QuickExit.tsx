/* ═══════════════════════════════════════════════════════════
   Quick Exit Button
   Safety-critical: replaces browser history so "Back" button
   won't return to this site. Fixed top-right, always visible.
   Also listens for Escape key.
   ═══════════════════════════════════════════════════════════ */

"use client";

import { useEffect } from "react";

export default function QuickExit() {
    /** Navigate away instantly, replacing history entry */
    const handleExit = () => {
        window.location.replace("https://www.google.com");
    };

    /* Escape key shortcut for quick exit */
    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") handleExit();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, []);

    return null; // Button UI removed per request, Escape key listener remains active
}
