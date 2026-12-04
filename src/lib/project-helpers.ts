import { Project } from "@/types";

export type ProjectFilterId = "all" | "commerce" | "education" | "fintech" | "mobile" | "web";

export const PROJECT_FILTERS: { id: ProjectFilterId; label: string }[] = [
    { id: "all", label: "All" },
    { id: "commerce", label: "E-commerce & Logistics" },
    { id: "education", label: "Education & AI" },
    { id: "fintech", label: "Fintech" },
    { id: "mobile", label: "Mobile Apps" },
    { id: "web", label: "Hospitality & Media" },
];

const TECH_TAGS = new Set([
    "Next.js",
    "React",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Node.js",
    "Express",
    "MongoDB",
    "PostgreSQL",
    "Firebase",
    "React Native",
    "Vercel",
    "Prisma",
    "Supabase",
    "Expo",
    "Flutter",
    "GraphQL",
    "Redis",
    "Python",
    "Stripe",
    "Paystack",
]);

/**
 * Extracts technical stack chips from a project's tags.
 */
export function getProjectTechTags(project: Project): string[] {
    const tech = project.tags.filter((tag) => TECH_TAGS.has(tag));
    return tech.length > 0 ? tech : project.tags.slice(0, 3);
}

/**
 * Builds the uppercase monospace category eyebrow label for a project
 * (e.g. "E-COMMERCE · MARKETPLACE", "AI/ML · EDUCATION").
 */
export function getProjectCategoryLabel(project: Project): string {
    if (project.category) {
        return project.category.toUpperCase();
    }

    const domainTags = project.tags.filter((tag) => !TECH_TAGS.has(tag));
    if (domainTags.length > 0) {
        return domainTags
            .slice(0, 2)
            .map((t) => t.toUpperCase())
            .join(" · ");
    }

    return "WEB APPLICATION";
}

/**
 * Returns the filter buckets that a project belongs to on /projects.
 */
export function getProjectFilterBuckets(project: Project): ProjectFilterId[] {
    const buckets = new Set<ProjectFilterId>();
    const haystack = [project.category || "", ...project.tags, project.title].join(" ").toLowerCase();

    if (
        haystack.includes("e-commerce") ||
        haystack.includes("ecommerce") ||
        haystack.includes("marketplace") ||
        haystack.includes("logistics") ||
        haystack.includes("delivery") ||
        haystack.includes("food")
    ) {
        buckets.add("commerce");
    }

    if (
        haystack.includes("education") ||
        haystack.includes("ai/ml") ||
        haystack.includes("school") ||
        haystack.includes("cbt") ||
        haystack.includes("edtech")
    ) {
        buckets.add("education");
    }

    if (
        haystack.includes("fintech") ||
        haystack.includes("banking") ||
        haystack.includes("finance") ||
        haystack.includes("payment")
    ) {
        buckets.add("fintech");
    }

    if (
        haystack.includes("mobile") ||
        haystack.includes("react native") ||
        haystack.includes("ios") ||
        haystack.includes("android") ||
        haystack.includes("pwa") ||
        Boolean(project.androidUrl) ||
        Boolean(project.iosUrl)
    ) {
        buckets.add("mobile");
    }

    if (
        haystack.includes("hospitality") ||
        haystack.includes("booking") ||
        haystack.includes("media") ||
        haystack.includes("nonprofit") ||
        haystack.includes("hotel") ||
        buckets.size === 0
    ) {
        buckets.add("web");
    }

    return Array.from(buckets);
}

/**
 * Infers a clean deliverable label for the case study metadata bar.
 */
export function getProjectDeliverable(project: Project): string {
    if (project.deliverable) return project.deliverable;
    const haystack = [...project.tags, project.title].join(" ").toLowerCase();
    if (haystack.includes("marketplace")) return "Web Marketplace";
    if (haystack.includes("logistics") || haystack.includes("delivery")) return "Web & Rider Platform";
    if (haystack.includes("education") || haystack.includes("ai/ml")) return "EdTech Web Platform";
    if (haystack.includes("fintech") || haystack.includes("pwa")) return "Fintech Web App";
    if (haystack.includes("mobile") || haystack.includes("react native")) return "Web & Mobile App";
    if (haystack.includes("hospitality")) return "Hospitality Platform";
    return "Web Application";
}
