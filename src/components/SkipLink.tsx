"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

export default function SkipLink() {
    return (
        <Link
            href="#main-content"
            className={cn(
                "sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100]",
                "focus:px-4 focus:py-2 focus:bg-primary focus:text-on-primary focus:rounded-full type-label-lg",
                "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface",
                "transition-all duration-120"
            )}
        >
            Skip to main content
        </Link>
    );
}
