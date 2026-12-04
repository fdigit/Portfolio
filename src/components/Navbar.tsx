"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/ThemeToggle";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsOpen(false);
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    const isLinkActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    return (
        <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
            <div className="max-w-7xl mx-auto px-4 md:px-12 py-4 flex items-center justify-between gap-4 md:gap-6">
                {/* Brand */}
                <Link
                    href="/"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-sm"
                >
                    <span className="inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-full bg-primary text-on-primary type-label-md font-bold">
                        {SITE_CONFIG.initials}
                    </span>
                    <span className="type-title-md text-on-surface">{SITE_CONFIG.name}</span>
                </Link>

                {/* Desktop Navigation */}
                <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
                    {NAV_LINKS.map((link) => {
                        const active = isLinkActive(link.href);
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                    "type-label-lg transition-colors duration-120 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-sm",
                                    active
                                        ? "text-primary"
                                        : "text-on-surface-variant hover:text-on-surface"
                                )}
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>

                {/* Desktop Right Actions */}
                <div className="hidden md:flex items-center gap-3">
                    <ThemeToggle />
                    <Link
                        href="/contact"
                        className="inline-flex items-center justify-center gap-2 px-6 py-2 rounded-full bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container dark:hover:text-white transition-colors duration-120 ease-out type-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                    >
                        Get in touch
                    </Link>
                </div>

                {/* Mobile Right Actions */}
                <div className="flex md:hidden items-center gap-2">
                    <Link
                        href="/contact"
                        onClick={() => setIsOpen(false)}
                        className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-primary text-on-primary type-label-lg"
                    >
                        Contact
                    </Link>
                    <ThemeToggle />
                    <button
                        type="button"
                        onClick={() => setIsOpen((prev) => !prev)}
                        aria-label={isOpen ? "Close navigation" : "Toggle navigation"}
                        aria-controls="mobile-navigation"
                        aria-expanded={isOpen}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-low text-on-surface border border-outline-variant hover:bg-surface-container transition-colors duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                        {isOpen ? (
                            <X className="w-4 h-4" aria-hidden="true" />
                        ) : (
                            <Menu className="w-4 h-4" aria-hidden="true" />
                        )}
                    </button>
                </div>
            </div>

            {/* Expandable Mobile Nav */}
            {isOpen && (
                <nav
                    id="mobile-navigation"
                    aria-label="Mobile navigation"
                    className="md:hidden px-4 pb-4 border-t border-outline-variant bg-surface"
                >
                    <div className="flex flex-col gap-1 pt-2">
                        {NAV_LINKS.map((link) => {
                            const active = isLinkActive(link.href);
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    aria-current={active ? "page" : undefined}
                                    className={cn(
                                        "type-label-lg py-2 px-2 rounded-sm transition-colors duration-120",
                                        active
                                            ? "text-primary bg-surface-container-low"
                                            : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </div>
                </nav>
            )}
        </header>
    );
}
