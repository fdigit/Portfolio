"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { Project } from "@/types";
import { CORE_STACK, SITE_CONFIG } from "@/lib/constants";
import { getProjectCategoryLabel, getProjectTechTags } from "@/lib/project-helpers";
import blurData from "@/lib/blurData.json";

interface HomeClientProps {
    featuredProjects: Project[];
    totalProjects: number;
}

const TOOLKIT_GROUPS = [
    {
        title: "Web experiences",
        description: "Interfaces that are fast, maintainable, and designed around real user needs.",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
    {
        title: "APIs & data",
        description: "The dependable services and data layers behind product experiences.",
        items: ["Node.js", "Express", "MongoDB", "PostgreSQL"],
    },
    {
        title: "Mobile & services",
        description: "Cross-platform apps and managed services that help teams ship efficiently.",
        items: ["React Native", "Firebase"],
    },
];

export default function HomeClient({ featuredProjects, totalProjects }: HomeClientProps) {
    const [leadProject, ...secondaryProjects] = featuredProjects;
    const blurMap = blurData as Record<string, string>;

    return (
        <main id="top" className="flex-1">
            {/* Oversized Type Hero */}
            <section className="max-w-7xl mx-auto px-4 md:px-12 pt-10 md:pt-20 pb-8">
                <div className="flex flex-col items-start gap-5 md:gap-6 max-w-4xl">
                    {/* Availability Chip */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-lowest text-secondary border border-outline-variant">
                        <span className="w-2 h-2 rounded-full bg-secondary-container" aria-hidden="true" />
                        <span className="type-label-md">Available for new projects</span>
                    </div>

                    {/* Display Headline */}
                    <h1 className="type-display-lg text-on-surface text-balance">
                        Hi, I&rsquo;m Mfon Francis &mdash; I build thoughtful web &amp; mobile products.
                    </h1>

                    {/* Lead Copy */}
                    <p className="type-body-lg text-on-surface-variant text-pretty max-w-prose">
                        Web &amp; Mobile Developer focused on reliable performance, clear design, and useful user
                        experiences&mdash;from polished interfaces to dependable APIs.
                    </p>

                    {/* Primary & Secondary CTAs */}
                    <div className="flex flex-wrap items-center gap-3 md:gap-4 pt-1">
                        <a
                            href="#projects"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container dark:hover:text-white transition-colors duration-120 ease-out type-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                        >
                            <span>View my projects</span>
                            <ArrowDown className="w-4 h-4" aria-hidden="true" />
                        </a>

                        <Link
                            href="/about"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low transition-colors duration-120 ease-out type-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                        >
                            <span>About Mfon</span>
                        </Link>
                    </div>

                    {/* Core Stack Strip */}
                    <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-outline-variant w-full">
                        <span className="type-label-md text-on-surface-variant mr-2">Core stack:</span>
                        {CORE_STACK.map((tech) => (
                            <span
                                key={tech}
                                className="inline-flex items-center px-3.5 py-1 rounded-full bg-surface-container-low text-on-surface border border-outline-variant type-label-md"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Projects (1 + 2 Showcase Grid) */}
            <section
                id="projects"
                className="max-w-7xl mx-auto px-4 md:px-12 py-14 md:py-20 border-t border-outline-variant"
            >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                    <div className="flex flex-col gap-1">
                        <span className="type-label-md text-primary">SELECTED WORK</span>
                        <h2 className="type-headline-lg text-on-surface text-balance">Featured Projects</h2>
                    </div>
                    <div className="flex flex-col md:items-end gap-2">
                        <p className="type-body-md text-on-surface-variant max-w-md md:text-right text-pretty">
                            A selection of shipped web applications and cross-platform mobile products.
                        </p>
                        <Link
                            href="/projects"
                            className="inline-flex items-center gap-1.5 type-label-lg text-primary hover:underline"
                        >
                            <span>View all {totalProjects} projects</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    {/* Lead Project: 12-column split card */}
                    {leadProject && (
                        <article className="lg:col-span-12 editorial-card editorial-card-interactive p-5 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center">
                            <Link
                                href={`/projects/${leadProject.slug}`}
                                className="lg:col-span-7 relative h-64 sm:h-80 md:h-96 overflow-hidden rounded-md bg-surface-container-low block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                                <Image
                                    src={leadProject.image}
                                    alt={`${leadProject.title} interface preview`}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 58vw"
                                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                                    priority
                                    placeholder={blurMap[leadProject.image] ? "blur" : "empty"}
                                    blurDataURL={blurMap[leadProject.image]}
                                />
                            </Link>

                            <div className="lg:col-span-5 flex flex-col justify-between gap-6 h-full py-1">
                                <div className="flex flex-col gap-4">
                                    <span className="type-label-md text-secondary">
                                        {getProjectCategoryLabel(leadProject)}
                                    </span>
                                    <h3 className="type-headline-lg text-on-surface">
                                        <Link
                                            href={`/projects/${leadProject.slug}`}
                                            className="hover:text-primary transition-colors duration-120"
                                        >
                                            {leadProject.title}
                                        </Link>
                                    </h3>
                                    <p className="type-body-md text-on-surface-variant text-pretty">
                                        {leadProject.description}
                                    </p>
                                    <div className="flex flex-wrap items-center gap-2 pt-1">
                                        {getProjectTechTags(leadProject)
                                            .slice(0, 4)
                                            .map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="inline-flex items-center px-3.5 py-1 rounded-full bg-surface-container-low text-on-surface border border-outline-variant type-label-md"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                    </div>
                                </div>

                                <footer className="flex flex-wrap items-center gap-3 pt-4 border-t border-outline-variant">
                                    <Link
                                        href={`/projects/${leadProject.slug}`}
                                        className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container dark:hover:text-white transition-colors duration-120 ease-out type-label-lg"
                                    >
                                        <span>View case study</span>
                                    </Link>
                                    {leadProject.url && (
                                        <a
                                            href={leadProject.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low transition-colors duration-120 ease-out type-label-lg"
                                        >
                                            <span>Live site</span>
                                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                                        </a>
                                    )}
                                </footer>
                            </div>
                        </article>
                    )}

                    {/* Secondary Featured Projects: 6-column cards */}
                    {secondaryProjects.map((project) => (
                        <article
                            key={project.slug}
                            className="lg:col-span-6 editorial-card editorial-card-interactive p-5 md:p-6 flex flex-col justify-between gap-6 h-full"
                        >
                            <div className="flex flex-col gap-4">
                                <Link
                                    href={`/projects/${project.slug}`}
                                    className="relative h-56 md:h-64 overflow-hidden rounded-md bg-surface-container-low block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                >
                                    <Image
                                        src={project.image}
                                        alt={`${project.title} preview`}
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 48vw"
                                        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                                        placeholder={blurMap[project.image] ? "blur" : "empty"}
                                        blurDataURL={blurMap[project.image]}
                                    />
                                </Link>

                                <header className="flex flex-col gap-1">
                                    <span className="type-label-md text-secondary">
                                        {getProjectCategoryLabel(project)}
                                    </span>
                                    <h3 className="type-headline-md text-on-surface">
                                        <Link
                                            href={`/projects/${project.slug}`}
                                            className="hover:text-primary transition-colors duration-120"
                                        >
                                            {project.title}
                                        </Link>
                                    </h3>
                                </header>

                                <p className="type-body-md text-on-surface-variant text-pretty">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap items-center gap-2">
                                    {getProjectTechTags(project)
                                        .slice(0, 3)
                                        .map((tag) => (
                                            <span
                                                key={tag}
                                                className="inline-flex items-center px-3.5 py-1 rounded-full bg-surface-container-low text-on-surface border border-outline-variant type-label-md"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                </div>
                            </div>

                            <footer className="flex items-center justify-between gap-4 pt-4 border-t border-outline-variant">
                                <Link
                                    href={`/projects/${project.slug}`}
                                    className="type-label-lg text-primary hover:underline inline-flex items-center gap-1.5"
                                >
                                    <span>View case study</span>
                                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                </Link>
                                {project.url && (
                                    <a
                                        href={project.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Open ${project.title} live site`}
                                        className="inline-flex items-center gap-1 text-on-surface-variant hover:text-on-surface type-label-lg transition-colors duration-120"
                                    >
                                        <span>Live</span>
                                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                                    </a>
                                )}
                            </footer>
                        </article>
                    ))}
                </div>
            </section>

            {/* Core Toolkit */}
            <section className="max-w-7xl mx-auto px-4 md:px-12 py-14 md:py-20 border-t border-outline-variant">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-4 flex flex-col gap-3">
                        <span className="type-label-md text-primary">CORE TOOLKIT</span>
                        <h2 className="type-headline-lg text-on-surface text-balance">
                            Technologies I use to ship products
                        </h2>
                        <p className="type-body-md text-on-surface-variant text-pretty">
                            I choose tools based on the product, the team, and the problem to solve&mdash;not just the
                            trend.
                        </p>
                    </div>

                    <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                        {TOOLKIT_GROUPS.map((group) => (
                            <div
                                key={group.title}
                                className="bg-surface-container-low border border-outline-variant rounded-xl p-6 flex flex-col justify-between gap-5 h-full"
                            >
                                <div className="flex flex-col gap-2">
                                    <h3 className="type-title-lg text-on-surface">{group.title}</h3>
                                    <p className="type-body-md text-on-surface-variant text-pretty">
                                        {group.description}
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {group.items.map((item) => (
                                        <span
                                            key={item}
                                            className="px-3 py-1 rounded-full bg-surface-container-lowest border border-outline-variant type-label-md text-on-surface"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About & Teaching Split */}
            <section
                id="about"
                className="max-w-7xl mx-auto px-4 md:px-12 py-14 md:py-20 border-t border-outline-variant"
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-5">
                        <div className="relative h-80 md:h-96 overflow-hidden rounded-xl border border-outline-variant bg-surface-container-low">
                            <Image
                                src="/images/mfon.webp"
                                alt="Portrait of Mfon Francis, Web and Mobile Developer"
                                fill
                                sizes="(max-width: 1024px) 100vw, 40vw"
                                className="object-cover"
                                placeholder={blurMap.mfon ? "blur" : "empty"}
                                blurDataURL={blurMap.mfon}
                            />
                        </div>
                    </div>

                    <div className="lg:col-span-7 flex flex-col items-start gap-4">
                        <span className="type-label-md text-primary">ABOUT ME</span>
                        <h2 className="type-display-md text-on-surface text-balance">
                            Clarity in code, patience in teaching.
                        </h2>
                        <p className="type-body-lg text-on-surface-variant text-pretty max-w-prose">
                            I&rsquo;m a passionate developer with a knack for teaching. I&rsquo;ve helped students at
                            Brain Island International School master the basics of coding, and I bring that same clarity
                            and patience to my engineering work.
                        </p>
                        <p className="type-body-md text-on-surface-variant text-pretty max-w-prose">
                            Whether I&rsquo;m building a complex web application or a cross-platform mobile solution, I
                            focus on creating intuitive, user-friendly experiences that hold up in production.
                        </p>
                        <div className="pt-2">
                            <Link
                                href="/about"
                                className="inline-flex items-center gap-1.5 type-label-lg text-primary hover:underline"
                            >
                                <span>Learn more about my background</span>
                                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact CTA */}
            <section id="contact" className="max-w-7xl mx-auto px-4 md:px-12 pb-16 md:pb-20">
                <div className="editorial-card p-8 md:p-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div className="flex flex-col gap-2 max-w-xl">
                        <span className="type-label-md text-secondary">START A CONVERSATION</span>
                        <h2 className="type-headline-lg text-on-surface text-balance">
                            Have a project or role in mind?
                        </h2>
                        <p className="type-body-md text-on-surface-variant text-pretty">
                            I&rsquo;m currently available for freelance work and full-time opportunities. Let&rsquo;s
                            build something reliable together.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <a
                            href={`mailto:${SITE_CONFIG.email}`}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container dark:hover:text-white transition-colors duration-120 ease-out type-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                        >
                            <Mail className="w-4 h-4" aria-hidden="true" />
                            <span>{SITE_CONFIG.email}</span>
                        </a>
                        <Link
                            href="/contact"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low transition-colors duration-120 ease-out type-label-lg"
                        >
                            <span>Send an inquiry</span>
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
