"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Send } from "lucide-react";
import { toast } from "sonner";
import { SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

const INQUIRY_TYPES = [
    {
        id: "Freelance project",
        timelineLabel: "Target timeline",
        messageLabel: "Project brief or scope",
    },
    {
        id: "Full-time role",
        timelineLabel: "Target start date",
        messageLabel: "Role & team details",
    },
    {
        id: "Teaching & mentorship",
        timelineLabel: "Preferred schedule",
        messageLabel: "Workshop or curriculum goals",
    },
] as const;

type InquiryTypeId = (typeof INQUIRY_TYPES)[number]["id"];

const MAX_MESSAGE_LENGTH = 600;

export default function ContactForm() {
    const [inquiryType, setInquiryType] = useState<InquiryTypeId>("Freelance project");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [organization, setOrganization] = useState("");
    const [timeline, setTimeline] = useState("Immediate (this month)");
    const [message, setMessage] = useState("");
    const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
    const [submittedData, setSubmittedData] = useState<{ name: string; inquiryType: InquiryTypeId } | null>(
        null
    );

    const activeMeta = INQUIRY_TYPES.find((item) => item.id === inquiryType) || INQUIRY_TYPES[0];

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const nextErrors: { name?: string; email?: string; message?: string } = {};
        if (!name.trim()) {
            nextErrors.name = "Please enter your name.";
        }
        const trimmedEmail = email.trim();
        if (!trimmedEmail || !trimmedEmail.includes("@") || !trimmedEmail.includes(".")) {
            nextErrors.email = "Please enter a valid email.";
        }
        if (!message.trim()) {
            nextErrors.message = "Please add a short note about your project or role.";
        }

        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors);
            return;
        }

        setErrors({});

        const subject = encodeURIComponent(`[Portfolio · ${inquiryType}] Inquiry from ${name.trim()}`);
        const bodyLines = [
            `Inquiry Type: ${inquiryType}`,
            `Name: ${name.trim()}`,
            `Email: ${trimmedEmail}`,
            organization.trim() ? `Company / Team: ${organization.trim()}` : null,
            `${activeMeta.timelineLabel}: ${timeline}`,
            "",
            message.trim(),
        ].filter((line): line is string => line !== null);

        const body = encodeURIComponent(bodyLines.join("\n"));
        window.location.assign(`mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`);
        toast.success("Your email app is opening with your inquiry ready to send.");

        setSubmittedData({ name: name.trim(), inquiryType });
    };

    const handleReset = () => {
        setName("");
        setEmail("");
        setOrganization("");
        setTimeline("Immediate (this month)");
        setMessage("");
        setErrors({});
        setSubmittedData(null);
    };

    if (submittedData) {
        return (
            <div className="flex flex-col items-start gap-6 py-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-container-low border border-outline-variant text-primary">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>

                <div className="flex flex-col gap-2">
                    <span className="type-label-md text-secondary">INQUIRY PREPARED</span>
                    <h2 className="type-headline-lg text-on-surface">
                        Thanks, {submittedData.name}.
                    </h2>
                    <p className="type-body-lg text-on-surface-variant text-pretty max-w-prose">
                        Your <span className="text-on-surface font-semibold">{submittedData.inquiryType}</span> note
                        is ready. Mfon typically responds within 24 hours at {SITE_CONFIG.email}.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low transition-colors duration-120 ease-out type-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                        Send another message
                    </button>

                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-1.5 type-label-lg text-primary hover:underline"
                    >
                        <span>Back to projects</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
            {/* Inquiry Type Chips */}
            <div className="flex flex-col gap-2">
                <span className="type-label-md text-on-surface-variant">WHAT ARE WE DISCUSSING?</span>
                <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Inquiry type">
                    {INQUIRY_TYPES.map((item) => {
                        const isSelected = inquiryType === item.id;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => setInquiryType(item.id)}
                                aria-pressed={isSelected}
                                className={cn(
                                    "inline-flex items-center px-4 py-1.5 rounded-full border type-label-md transition-colors duration-120 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
                                    isSelected
                                        ? "bg-primary text-on-primary border-primary"
                                        : "bg-surface-container-low text-on-surface border-outline-variant hover:bg-surface-container"
                                )}
                            >
                                {item.id}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Name & Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="sender-name" className="type-label-lg text-on-surface">
                        Your name
                    </label>
                    <input
                        id="sender-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Adaeze Okafor"
                        className="w-full px-4 py-2.5 rounded-md bg-surface border border-outline-variant text-on-surface type-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
                    />
                    {errors.name && <span className="type-label-md text-error">{errors.name}</span>}
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="sender-email" className="type-label-lg text-on-surface">
                        Email address
                    </label>
                    <input
                        id="sender-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="adaeze@company.com"
                        className="w-full px-4 py-2.5 rounded-md bg-surface border border-outline-variant text-on-surface type-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
                    />
                    {errors.email && <span className="type-label-md text-error">{errors.email}</span>}
                </div>
            </div>

            {/* Organization & Timeline Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="sender-org" className="type-label-lg text-on-surface">
                        Company or team (optional)
                    </label>
                    <input
                        id="sender-org"
                        name="organization"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Vendora Labs"
                        className="w-full px-4 py-2.5 rounded-md bg-surface border border-outline-variant text-on-surface type-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="project-timeline" className="type-label-lg text-on-surface">
                        {activeMeta.timelineLabel}
                    </label>
                    <select
                        id="project-timeline"
                        name="timeline"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-md bg-surface border border-outline-variant text-on-surface type-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
                    >
                        <option value="Immediate (this month)">Immediate (this month)</option>
                        <option value="1–2 months">1–2 months</option>
                        <option value="Flexible">Flexible</option>
                    </select>
                </div>
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                    <label htmlFor="sender-message" className="type-label-lg text-on-surface">
                        {activeMeta.messageLabel}
                    </label>
                    <span className="type-label-md text-on-surface-variant tabular-nums">
                        {message.length} / {MAX_MESSAGE_LENGTH}
                    </span>
                </div>
                <textarea
                    id="sender-message"
                    name="message"
                    rows={5}
                    maxLength={MAX_MESSAGE_LENGTH}
                    required
                    value={message}
                    onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share what you're building, the platform (web, mobile, or both), and any key goals..."
                    className="w-full px-4 py-2.5 rounded-md bg-surface border border-outline-variant text-on-surface type-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors resize-y"
                />
                {errors.message && <span className="type-label-md text-error">{errors.message}</span>}
            </div>

            {/* Submit Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant">
                <span className="type-body-md text-on-surface-variant">
                    Directs to {SITE_CONFIG.email}
                </span>

                <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container dark:hover:text-white transition-colors duration-120 ease-out type-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface cursor-pointer"
                >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send inquiry</span>
                </button>
            </div>
        </form>
    );
}
