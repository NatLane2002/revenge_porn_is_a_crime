/* ═══════════════════════════════════════════════════════════
   Shadcn UI — Textarea Component
   Accessible textarea with editorial focus ring styling.
   ═══════════════════════════════════════════════════════════ */

import { cn } from "@/lib/utils";
import * as React from "react";

const Textarea = React.forwardRef<
    HTMLTextAreaElement,
    React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
    return (
        <textarea
            className={cn(
                "flex min-h-[160px] w-full rounded-md border-2 border-brand-black/15 bg-white px-4 py-3 text-base font-sans text-brand-black transition-colors placeholder:text-brand-black/35 focus-visible:outline-none focus-visible:border-brand-red focus-visible:ring-2 focus-visible:ring-brand-red/20 disabled:cursor-not-allowed disabled:opacity-50 resize-y leading-relaxed",
                className
            )}
            ref={ref}
            {...props}
        />
    );
});
Textarea.displayName = "Textarea";

export { Textarea };

