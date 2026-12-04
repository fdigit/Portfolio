import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gauge, Layers, Mail, MousePointerClick } from "lucide-react";
import Reveal from "@/components/Reveal";
import blurData from "@/lib/blurData.json";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
    title: "About",
    description:
        "Learn about Mfon Francis — a Web & Mobile Developer and Educator based in Port Harcourt building reliable web applications and cross-platform mobile products.",
    path: "/about",
});

const PRINCIPLES = [
    {
        icon: Gauge,
        title: "Reliable performance",
        description:
            "Fast initial loads, predictable state, and interfaces that stay responsive on everyday mobile connections.",
    },
    {
        icon: Layers,
        title: "Maintainable systems",
        description:
            "Clean TypeScript boundaries and modular components so teams can iterate confidently months after launch.",
    },
    {
        icon: MousePointerClick,
        title: "Useful experiences",
        description:
            "Every screen serves a clear user goal—from local marketplace checkouts to guided exam preparation.",
    },
];

export default function AboutPage() {
    const blurMap = blurData as Record<string, string>;

    return (
        <main id="about-hero" className="flex-1">
            {/* About Hero Split */}
            <section className="max-w-7xl mx-auto px-4 md:px-12 py-12 md:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7 flex flex-col items-start gap-5 md:gap-6">
                        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant">
                            <span className="w-2 h-2 rounded-full bg-cta" aria-hidden="true" />
                            <span className="type-label-md">Web &amp; Mobile Developer &middot; Educator</span>
                        </div>

                        <h1 className="type-display-lg text-on-surface text-balance">
                            Clarity in code, <em className="italic text-cta font-normal">patience</em> in teaching.
                        </h1>

                        <p className="type-body-lg text-on-surface-variant text-pretty max-w-prose">
                            I&rsquo;m Mfon Francis&mdash;a developer based in Port Harcourt who builds dependable web
                            applications and cross-platform mobile products, and helps students take their first
                            confident steps into programming.
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            <Link
                                href="/projects"
                                className="btn-cta group px-6 py-3.5 type-label-lg"
                            >
                                <span>Explore my work</span>
                                <ArrowRight
                                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                                    aria-hidden="true"
                                />
                            </Link>

                            <Link
                                href="/contact"
                                className="btn-secondary px-6 py-3.5 type-label-lg"
                            >
                                Get in touch
                            </Link>
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <div className="relative h-80 md:h-96 overflow-hidden rounded-xl border border-outline-variant bg-surface-container-low shadow-sm group">
                            <Image
                                src="/images/mfon.webp"
                                alt="Portrait of Mfon Francis"
                                fill
                                sizes="(max-width: 1024px) 100vw, 40vw"
                                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                                priority
                                placeholder={blurMap.mfon ? "blur" : "empty"}
                                blurDataURL={blurMap.mfon}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Teaching & Engineering Background */}
            <section className="max-w-7xl mx-auto px-4 md:px-12 py-14 md:py-20 border-t border-outline-variant">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <Reveal className="lg:col-span-4 flex flex-col gap-2">
                        <span className="type-label-md text-cta">01 / BACKGROUND</span>
                        <h2 className="type-headline-lg text-on-surface text-balance">
                            Classroom to production
                        </h2>
                    </Reveal>

                    <Reveal delay={80} className="lg:col-span-8 flex flex-col gap-5">
                        <p className="type-body-lg text-on-surface-variant text-pretty max-w-prose">
                            Teaching students at Brain Island International School how to break down problems, debug
                            step by step, and write readable code sharpened how I build software for real teams.
                        </p>
                        <p className="type-body-md text-on-surface-variant text-pretty max-w-prose">
                            When you have to explain why a state transition works to a beginner, you stop hiding behind
                            unnecessary complexity. I carry that same discipline into every product&mdash;choosing
                            straightforward architectures, clear interfaces, and tools that fit the problem rather than
                            the latest trend.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                            <div className="bg-surface-container-low border border-outline-variant rounded-xl p-6 flex flex-col gap-2">
                                <span className="type-label-md text-secondary">TEACHING</span>
                                <h3 className="type-title-lg text-on-surface">
                                    Brain Island International School
                                </h3>
                                <p className="type-body-md text-on-surface-variant">
                                    Mentored students in foundational programming logic, web basics, Scratch, and
                                    structured problem solving.
                                </p>
                            </div>

                            <div className="bg-surface-container-low border border-outline-variant rounded-xl p-6 flex flex-col gap-2">
                                <span className="type-label-md text-secondary">PRODUCT CRAFT</span>
                                <h3 className="type-title-lg text-on-surface">End-to-end delivery</h3>
                                <p className="type-body-md text-on-surface-variant">
                                    From UI layout and TypeScript frontends to Express, MongoDB, PostgreSQL, and
                                    Firebase backends.
                                </p>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* How I Work */}
            <section className="max-w-7xl mx-auto px-4 md:px-12 py-14 md:py-20 border-t border-outline-variant">
                <Reveal className="flex flex-col gap-1.5 mb-8">
                    <span className="type-label-md text-cta">02 / HOW I WORK</span>
                    <h2 className="type-headline-lg text-on-surface text-balance">
                        Principles I ship by
                    </h2>
                </Reveal>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                    {PRINCIPLES.map((principle, idx) => {
                        const Icon = principle.icon;
                        return (
                            <Reveal key={principle.title} delay={idx * 80} className="h-full">
                                <article className="editorial-card editorial-card-interactive p-6 flex flex-col gap-3 h-full">
                                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-cta-soft text-cta">
                                        <Icon className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <h3 className="type-title-lg text-on-surface">{principle.title}</h3>
                                    <p className="type-body-md text-on-surface-variant text-pretty">
                                        {principle.description}
                                    </p>
                                </article>
                            </Reveal>
                        );
                    })}
                </div>
            </section>

            {/* Availability Contact CTA */}
            <section className="max-w-7xl mx-auto px-4 md:px-12 pb-16 md:pb-20">
                <Reveal>
                    <div className="editorial-card p-6 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex flex-col gap-2 max-w-xl">
                            <span className="type-label-md text-cta">03 / AVAILABILITY</span>
                            <h2 className="type-headline-lg text-on-surface">
                                Open to freelance &amp; full-time roles
                            </h2>
                            <p className="type-body-md text-on-surface-variant">
                                Looking for a developer who cares about both product craft and clean engineering?
                                Let&rsquo;s talk.
                            </p>
                        </div>

                        <Link
                            href="/contact"
                            className="btn-cta group px-6 py-3.5 type-label-lg shrink-0"
                        >
                            <Mail className="w-4 h-4" aria-hidden="true" />
                            <span>Start a conversation</span>
                        </Link>
                    </div>
                </Reveal>
            </section>
        </main>
    );
}
