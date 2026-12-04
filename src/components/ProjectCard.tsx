"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Project } from "@/types";
import { getProjectCategoryLabel, getProjectTechTags } from "@/lib/project-helpers";
import blurData from "@/lib/blurData.json";

export default function ProjectCard(project: Project) {
    const [imageError, setImageError] = useState(false);
    const blurMap = blurData as Record<string, string>;
    const techTags = getProjectTechTags(project);
    const categoryLabel = getProjectCategoryLabel(project);

    return (
        <article className="editorial-card editorial-card-interactive p-5 md:p-6 flex flex-col justify-between gap-5 h-full">
            <div className="flex flex-col gap-4">
                {project.image && !imageError && (
                    <Link
                        href={`/projects/${project.slug}`}
                        className="relative h-48 overflow-hidden rounded-md bg-surface-container-low block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta"
                    >
                        <Image
                            src={project.image}
                            alt={`${project.title} preview`}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                            onError={() => setImageError(true)}
                            placeholder={blurMap[project.image] ? "blur" : "empty"}
                            blurDataURL={blurMap[project.image]}
                        />
                    </Link>
                )}

                <header className="flex flex-col gap-1">
                    <span className="type-label-md text-secondary">{categoryLabel}</span>
                    <h2 className="type-title-lg text-on-surface">
                        <Link
                            href={`/projects/${project.slug}`}
                            className="hover:text-cta transition-colors duration-150"
                        >
                            {project.title}
                        </Link>
                    </h2>
                </header>

                <p className="type-body-md text-on-surface-variant text-pretty line-clamp-3">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                    {techTags.slice(0, 3).map((tag) => (
                        <span
                            key={tag}
                            className="px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant type-label-md text-on-surface"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            <footer className="flex items-center justify-between gap-4 pt-4 border-t border-outline-variant">
                <Link
                    href={`/projects/${project.slug}`}
                    className="group type-label-lg text-cta hover:underline inline-flex items-center gap-1.5"
                >
                    <span>View case study</span>
                    <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                    />
                </Link>

                {project.url && (
                    <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} live site`}
                        className="group type-label-lg text-on-surface-variant hover:text-on-surface inline-flex items-center gap-1 transition-colors duration-150"
                    >
                        <span>Live</span>
                        <ArrowUpRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                        />
                    </a>
                )}
            </footer>
        </article>
    );
}
