/* ═══════════════════════════════════════════════════════════
   Server Actions — Abstracted Data Layer
   Mock implementations that can be swapped for real DB calls.
   ═══════════════════════════════════════════════════════════ */

"use server";

import { StorySubmission } from "@/types";

/**
 * Submit a survivor story.
 * Currently mocked — replace the body with a real DB insert
 * (e.g., Prisma, Drizzle, or raw SQL) without touching the UI.
 */
export async function submitStory(
    data: Omit<StorySubmission, "id" | "createdAt">
): Promise<{ success: boolean; message: string }> {
    try {
        // ── Mock: simulate a network delay ──
        await new Promise((resolve) => setTimeout(resolve, 800));

        // ── Mock: log the submission ──
        console.log("[MOCK DB] Story submitted:", {
            ...data,
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
        });

        return {
            success: true,
            message:
                "Your story has been received. Thank you for your courage.",
        };
    } catch {
        return {
            success: false,
            message: "Something went wrong. Please try again later.",
        };
    }
}
