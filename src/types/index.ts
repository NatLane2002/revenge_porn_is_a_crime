/* ═══════════════════════════════════════════════════════════
   TypeScript Data Models
   Strict interfaces for all data, prepped for future DB.
   ═══════════════════════════════════════════════════════════ */

/** Story submission from the "Share Your Story" form */
export interface StorySubmission {
    id?: string;
    alias: string;
    email?: string;
    story: string;
    consentToPublish: boolean;
    createdAt?: Date;
}

/** Blog / update post for "The Precedent" page */
export interface BlogPost {
    id: string;
    title: string;
    excerpt: string;
    content: string;
    author: string;
    publishedAt: Date;
    slug: string;
    coverImageUrl?: string;
    tags: string[];
}

/** External resource link */
export interface Resource {
    id: string;
    name: string;
    description: string;
    url: string;
    category: "tech-takedown" | "nl-lifeline" | "national-guidance";
    phone?: string;
    qrCodeUrl?: string;
}

/** Legal information card */
export interface LegalInfo {
    id: string;
    title: string;
    summary: string;
    details: string;
    category: "definition" | "myth" | "consequence";
    iconName?: string;
}

/** Navigation link */
export interface NavLink {
    label: string;
    href: string;
}
