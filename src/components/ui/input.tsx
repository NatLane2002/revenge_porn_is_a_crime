/* ═══════════════════════════════════════════════════════════
   Shadcn UI — Input Component
   Accessible text input with editorial focus ring styling.
   ═══════════════════════════════════════════════════════════ */

import { cn } from "@/lib/utils";
import * as React from "react";

const Input = React.forwardRef<
    HTMLInputElement,
    React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
    return (
        <input
            type={type}
            className={cn(
                "flex h-11 w-full rounded-md border-2 border-brand-black/15 bg-white px-4 py-2 text-base font-sans text-brand-black transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-brand-black/35 focus-visible:outline-none focus-visible:border-brand-red focus-visible:ring-2 focus-visible:ring-brand-red/20 disabled:cursor-not-allowed disabled:opacity-50",
                className
            )}
            ref={ref}
            {...props}
        />
    );
});
Input.displayName = "Input";

export { Input };

