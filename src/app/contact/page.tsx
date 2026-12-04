"use client";

import { useState } from "react";
import { Check, Copy, Phone } from "lucide-react";
import { toast } from "sonner";
import ContactForm from "@/components/forms/ContactForm";
import { SITE_CONFIG } from "@/lib/constants";

export default function ContactPage() {
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(SITE_CONFIG.email);
            setCopied(true);
            toast.success("Email address copied to clipboard.");
            setTimeout(() => setCopied(false), 2000);
        } catch {
            toast.error("Could not copy email. You can click it directly to email.");
        }
    };

    return (
        <main id="contact-form-section" className="flex-1">
            <section className="max-w-7xl mx-auto px-4 md:px-12 py-12 md:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left Column: Intro & Direct Info */}
                    <div className="lg:col-span-5 flex flex-col items-start gap-6">
                        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant">
                            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-available opacity-60" />
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-status-available" />
                            </span>
                            <span className="type-label-md">Available for new projects</span>
                        </div>

                        <h1 className="type-display-md text-on-surface text-balance">
                            Let&rsquo;s build <em className="italic text-cta font-normal">together</em>.
                        </h1>

                        <p className="type-body-lg text-on-surface-variant text-pretty max-w-prose">
                            Whether you&rsquo;re hiring for a product engineering team or scoping a new web or mobile
                            build, share a few details and I&rsquo;ll reply within one business day.
                        </p>

                        {/* Direct Contact Details Card */}
                        <div className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-6 flex flex-col gap-5">
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex flex-col gap-1 min-w-0">
                                    <span className="type-label-md text-on-surface-variant">DIRECT EMAIL</span>
                                    <a
                                        href={`mailto:${SITE_CONFIG.email}`}
                                        className="type-title-md text-cta hover:underline truncate"
                                    >
                                        {SITE_CONFIG.email}
                                    </a>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleCopyEmail}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant hover:border-cta transition-colors duration-150 ease-out type-label-md shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta"
                                >
                                    {copied ? (
                                        <Check className="w-3.5 h-3.5 text-status-available" aria-hidden="true" />
                                    ) : (
                                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                    )}
                                    <span>{copied ? "Copied" : "Copy"}</span>
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-outline-variant">
                                <div className="flex flex-col gap-1">
                                    <span className="type-label-md text-on-surface-variant">LOCATION</span>
                                    <span className="type-body-md text-on-surface">{SITE_CONFIG.location}</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="type-label-md text-on-surface-variant">RESPONSE TIME</span>
                                    <span className="type-body-md text-on-surface">{SITE_CONFIG.responseTime}</span>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-outline-variant flex items-center justify-between gap-4">
                                <div className="flex flex-col gap-1">
                                    <span className="type-label-md text-on-surface-variant">PHONE / WHATSAPP</span>
                                    <a
                                        href={`tel:${SITE_CONFIG.phone}`}
                                        className="type-body-md text-on-surface hover:text-cta transition-colors inline-flex items-center gap-1.5 tabular-nums"
                                    >
                                        <Phone className="w-3.5 h-3.5 text-on-surface-variant" aria-hidden="true" />
                                        <span>{SITE_CONFIG.phone}</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Interactive Inquiry Form */}
                    <div className="lg:col-span-7">
                        <div className="editorial-card p-6 md:p-8">
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
