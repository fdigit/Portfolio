import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG, NAV_LINKS } from "@/lib/constants";

export default function Footer() {
    return (
        <footer className="border-t border-outline-variant bg-surface-container-low" role="contentinfo">
            <div className="max-w-7xl mx-auto px-4 md:px-12 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-on-surface text-surface type-label-sm font-bold">
                            {SITE_CONFIG.initials}
                        </span>
                        <span className="type-title-md text-on-surface">{SITE_CONFIG.name}</span>
                    </div>
                    <span className="type-body-md text-on-surface-variant">
                        Building modern web apps and mobile experiences with clarity and precision.
                    </span>
                </div>

                <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="type-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta rounded-sm"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="group inline-flex items-center gap-1 type-label-md text-cta hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta rounded-sm"
                        aria-label={`Send email to ${SITE_CONFIG.email}`}
                    >
                        <span>{SITE_CONFIG.email}</span>
                        <ArrowUpRight
                            className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                        />
                    </a>
                </nav>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-12 py-4 border-t border-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <p className="type-label-md text-on-surface-variant tabular-nums">
                    &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
                </p>
                <p className="type-label-sm text-on-surface-variant">
                    {SITE_CONFIG.location}
                </p>
            </div>
        </footer>
    );
}
