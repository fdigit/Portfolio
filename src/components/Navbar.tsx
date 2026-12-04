"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/ThemeToggle";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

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
        <header
            className={cn(
                "sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b transition-all duration-200",
                scrolled ? "border-outline-variant shadow-xs" : "border-outline-variant/60"
            )}
        >
            <div className="max-w-7xl mx-auto px-4 md:px-12 py-3.5 md:py-4 flex items-center justify-between gap-4 md:gap-6">
                {/* Brand */}
                <Link
                    href="/"
                    onClick={() => setIsOpen(false)}
                    className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-sm"
                >
                    <span className="inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-full bg-on-surface text-surface group-hover:bg-cta group-hover:text-on-cta transition-colors duration-200 type-label-md font-bold">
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
                                data-active={active ? "true" : "false"}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                    "nav-link-underline type-label-lg py-1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-sm",
                                    active
                                        ? "text-on-surface"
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
                        className="btn-cta group px-5 py-2 type-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                    >
                        <span>Get in touch</span>
                        <ArrowUpRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                        />
                    </Link>
                </div>

                {/* Mobile Right Actions */}
                <div className="flex md:hidden items-center gap-2">
                    <Link
                        href="/contact"
                        onClick={() => setIsOpen(false)}
                        className="btn-cta px-4 py-1.5 type-label-lg"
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
                        className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-low text-on-surface border border-outline-variant hover:bg-surface-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta"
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
                    className="md:hidden px-4 pb-4 border-t border-outline-variant bg-surface animate-editorial-rise"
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
                                        "type-label-lg py-2.5 px-3 rounded-md transition-colors duration-150",
                                        active
                                            ? "text-cta bg-cta-soft"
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
