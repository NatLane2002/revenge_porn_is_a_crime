/* ═══════════════════════════════════════════════════════════
   AnimatedSection — Reusable Framer Motion scroll-reveal
   Wraps children in a fade-up animation triggered on viewport entry.
   ═══════════════════════════════════════════════════════════ */

"use client";

import { motion, type Variants } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedSectionProps {
    children: ReactNode;
    className?: string;
    /** Delay in seconds before animation starts */
    delay?: number;
    /** Animation direction */
    direction?: "up" | "down" | "left" | "right";
}

const directionMap = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
};

export default function AnimatedSection({
    children,
    className = "",
    delay = 0,
    direction = "up",
}: AnimatedSectionProps) {
    const offset = directionMap[direction];

    const variants: Variants = {
        hidden: {
            opacity: 0,
            x: offset.x,
            y: offset.y,
        },
        visible: {
            opacity: 1,
            x: 0,
            y: 0,
            transition: {
                duration: 0.7,
                delay,
                ease: [0.25, 0.4, 0.25, 1],
            },
        },
    };

    return (
        <motion.div
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
