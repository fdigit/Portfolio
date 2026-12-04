import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Globe, Smartphone } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import ProjectHeroImage from "@/components/ProjectHeroImage";
import Reveal from "@/components/Reveal";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import {
    getProjectCategoryLabel,
    getProjectDeliverable,
    getProjectTechTags,
} from "@/lib/project-helpers";
import { createMetadata, createStructuredData } from "@/lib/metadata";

interface ProjectPageProps {
    params: Promise<{
        slug: string;
    }>;
}

function formatDisplayUrl(url: string): string {
    try {
        const parsed = new URL(url);
        return parsed.hostname.replace(/^www\./, "");
    } catch {
        return url;
    }
}

export async function generateStaticParams() {
    const projectsData = getAllProjects();
    return projectsData.map((project) => ({
        slug: project.slug,
    }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) {
        return {};
    }

    return createMetadata({
        title: `${project.title} — Case Study`,
        description: project.description,
        path: `/projects/${slug}`,
        type: "article",
    });
}

export default async function ProjectDetailsPage({ params }: ProjectPageProps) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) {
        notFound();
    }

    const allProjects = getAllProjects();
    const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
    const nextProject =
        allProjects.length > 1
            ? allProjects[(currentIndex + 1) % allProjects.length]
            : null;

    const categoryLabel = getProjectCategoryLabel(project);
    const techTags = getProjectTechTags(project);
    const deliverable = getProjectDeliverable(project);
    const displayHost = project.url ? formatDisplayUrl(project.url) : null;

    const projectStructuredData = createStructuredData("Project", {
        name: project.title,
        description: project.description,
        applicationCategory: "WebApplication",
        operatingSystem: "Web",
        url: project.url,
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
    });

    return (
        <main className="flex-1">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(projectStructuredData) }}
            />

            {/* Case Study Hero */}
            <section className="max-w-7xl mx-auto px-4 md:px-12 pt-8 md:pt-12 pb-14 md:pb-20">
                <div className="flex flex-col items-start gap-6">
                    <Link
                        href="/projects"
                        className="group inline-flex items-center gap-1.5 type-label-lg text-on-surface-variant hover:text-cta transition-colors duration-150"
                    >
                        <ArrowLeft
                            className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
                            aria-hidden="true"
                        />
                        <span>Back to projects</span>
                    </Link>

                    <div className="flex flex-col items-start gap-4 max-w-4xl">
                        <span className="type-label-md text-cta">
                            CASE STUDY &middot; {categoryLabel}
                        </span>
                        <h1 className="type-display-lg text-on-surface text-balance">
                            {project.title}
                        </h1>
                        <p className="type-body-lg text-on-surface-variant text-pretty max-w-prose">
                            {project.description}
                        </p>
                    </div>

                    {/* Primary Orange & Secondary Action Pills */}
                    <div className="flex flex-wrap items-center gap-3">
                        {project.url && (
                            <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-cta group px-6 py-3.5 type-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                            >
                                <Globe className="w-4 h-4" aria-hidden="true" />
                                <span>Open live app</span>
                                <ArrowUpRight
                                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    aria-hidden="true"
                                />
                            </a>
                        )}

                        {project.androidUrl && (
                            <a
                                href={project.androidUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-secondary group px-6 py-3.5 type-label-lg"
                            >
                                <Smartphone className="w-4 h-4" aria-hidden="true" />
                                <span>Android app</span>
                                <ArrowUpRight
                                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    aria-hidden="true"
                                />
                            </a>
                        )}

                        {project.iosUrl && (
                            <a
                                href={project.iosUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-secondary group px-6 py-3.5 type-label-lg"
                            >
                                <Smartphone className="w-4 h-4" aria-hidden="true" />
                                <span>iOS app</span>
                                <ArrowUpRight
                                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    aria-hidden="true"
                                />
                            </a>
                        )}

                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-secondary group px-6 py-3.5 type-label-lg"
                            >
                                <Github className="w-4 h-4" aria-hidden="true" />
                                <span>View code</span>
                                <ArrowUpRight
                                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    aria-hidden="true"
                                />
                            </a>
                        )}

                        <Link
                            href="/contact"
                            className="btn-secondary px-6 py-3.5 type-label-lg"
                        >
                            <span>Discuss a similar build</span>
                        </Link>
                    </div>

                    {/* Metadata Grid */}
                    <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-6 py-6 border-y border-outline-variant">
                        <div className="flex flex-col gap-1">
                            <span className="type-label-md text-on-surface-variant">ROLE</span>
                            <span className="type-title-md text-on-surface">
                                {project.role || "Full-Stack & Product UI"}
                            </span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="type-label-md text-on-surface-variant">
                                {project.region ? "REGION" : "YEAR"}
                            </span>
                            <span className="type-title-md text-on-surface tabular-nums">
                                {project.region || project.year || "2025 / 2026"}
                            </span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="type-label-md text-on-surface-variant">CORE STACK</span>
                            <span className="type-title-md text-on-surface">
                                {techTags.slice(0, 3).join(" · ")}
                            </span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="type-label-md text-on-surface-variant">
                                {displayHost ? "LIVE APP" : "DELIVERABLE"}
                            </span>
                            {project.url && displayHost ? (
                                <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group type-title-md text-cta hover:underline inline-flex items-center gap-1 truncate"
                                >
                                    <span className="truncate">{displayHost}</span>
                                    <ArrowUpRight
                                        className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        aria-hidden="true"
                                    />
                                </a>
                            ) : (
                                <span className="type-title-md text-on-surface">{deliverable}</span>
                            )}
                        </div>
                    </div>

                    {/* Framed Hero Preview */}
                    <div className="w-full editorial-card p-3 md:p-4 flex flex-col gap-3">
                        {project.url && displayHost && (
                            <div className="flex items-center justify-between gap-4 px-2 pt-1">
                                <span className="type-label-md text-on-surface-variant">
                                    LIVE PREVIEW &middot; {deliverable.toUpperCase()}
                                </span>
                                <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-1 type-label-md text-cta hover:underline"
                                >
                                    <span>{displayHost}</span>
                                    <ArrowUpRight
                                        className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        aria-hidden="true"
                                    />
                                </a>
                            </div>
                        )}
                        {project.url ? (
                            <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${project.title} live app`}
                                className="relative h-64 sm:h-80 md:h-[28rem] overflow-hidden rounded-md bg-surface-container-low block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta"
                            >
                                <ProjectHeroImage
                                    src={project.image}
                                    alt={`${project.title} preview`}
                                    slug={project.slug}
                                />
                            </a>
                        ) : (
                            <div className="relative h-64 sm:h-80 md:h-[28rem] overflow-hidden rounded-md bg-surface-container-low">
                                <ProjectHeroImage
                                    src={project.image}
                                    alt={`${project.title} preview`}
                                    slug={project.slug}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Case Study Narrative (MDX) */}
            {project.content && (
                <section className="max-w-7xl mx-auto px-4 md:px-12 py-14 md:py-20 border-t border-outline-variant">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-4 flex flex-col items-start gap-4 lg:sticky lg:top-24">
                            <div className="flex flex-col gap-2">
                                <span className="type-label-md text-cta">PROJECT BREAKDOWN</span>
                                <h2 className="type-headline-lg text-on-surface text-balance">
                                    Problem, architecture, and delivery
                                </h2>
                                {project.timeline && (
                                    <p className="type-label-md text-on-surface-variant pt-1">
                                        Timeline: {project.timeline}
                                    </p>
                                )}
                            </div>

                            {project.url && (
                                <div className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-4 flex flex-col gap-3">
                                    <span className="type-label-md text-on-surface-variant">
                                        EXPERIENCE IT LIVE
                                    </span>
                                    <a
                                        href={project.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-cta group px-5 py-2.5 type-label-lg"
                                    >
                                        <Globe className="w-4 h-4" aria-hidden="true" />
                                        <span>Open live app</span>
                                        <ArrowUpRight
                                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                            aria-hidden="true"
                                        />
                                    </a>
                                    {displayHost && (
                                        <span className="type-label-sm text-on-surface-variant text-center truncate">
                                            {displayHost}
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>

                        <Reveal className="lg:col-span-8 editorial-prose">
                            <MDXRemote source={project.content} />
                        </Reveal>
                    </div>
                </section>
            )}

            {/* Engineering & Stack Strip */}
            <section className="max-w-7xl mx-auto px-4 md:px-12 py-14 md:py-20 border-t border-outline-variant">
                <Reveal>
                    <div className="bg-surface-container-low border border-outline-variant rounded-xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center">
                        <div className="lg:col-span-5 flex flex-col gap-2">
                            <span className="type-label-md text-cta">ENGINEERING</span>
                            <h2 className="type-headline-lg text-on-surface text-balance">
                                Technologies &amp; domains
                            </h2>
                            <p className="type-body-md text-on-surface-variant text-pretty">
                                Built with maintainable TypeScript boundaries, fast loads, and responsive UI tailored to
                                real-world users.
                            </p>
                        </div>

                        <div className="lg:col-span-7 flex flex-wrap gap-2">
                            {project.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="inline-flex items-center px-4 py-1.5 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant type-label-md"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </section>

            {/* Next Case Study Card */}
            {nextProject && (
                <section className="max-w-7xl mx-auto px-4 md:px-12 pb-16 md:pb-20">
                    <Reveal>
                        <Link
                            href={`/projects/${nextProject.slug}`}
                            className="group editorial-card editorial-card-interactive p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta"
                        >
                            <div className="flex flex-col gap-1 max-w-2xl">
                                <span className="type-label-md text-cta">NEXT CASE STUDY</span>
                                <h2 className="type-headline-lg text-on-surface">{nextProject.title}</h2>
                                <p className="type-body-md text-on-surface-variant text-pretty">
                                    {nextProject.description}
                                </p>
                            </div>

                            <span className="inline-flex items-center gap-1.5 type-label-lg text-cta shrink-0">
                                <span>Read next</span>
                                <ArrowRight
                                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                                    aria-hidden="true"
                                />
                            </span>
                        </Link>
                    </Reveal>
                </section>
            )}
        </main>
    );
}
