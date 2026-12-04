import Link from "next/link";
import { SITE_CONFIG, NAV_LINKS } from "@/lib/constants";

export default function Footer() {
    return (
        <footer className="border-t border-outline-variant bg-surface-container-low" role="contentinfo">
            <div className="max-w-7xl mx-auto px-4 md:px-12 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex flex-col gap-1">
                    <span className="type-title-md text-on-surface">{SITE_CONFIG.name}</span>
                    <span className="type-body-md text-on-surface-variant">
                        Building modern web apps and mobile experiences with clarity and precision.
                    </span>
                </div>

                <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="type-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="type-label-md text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                        aria-label={`Send email to ${SITE_CONFIG.email}`}
                    >
                        {SITE_CONFIG.email}
                    </a>
                </nav>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-12 py-4 border-t border-outline-variant">
                <p className="type-label-md text-on-surface-variant tabular-nums">
                    &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
