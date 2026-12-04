"use client";

import { useState, useMemo } from "react";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { Project } from "@/types";
import {
    PROJECT_FILTERS,
    ProjectFilterId,
    getProjectFilterBuckets,
} from "@/lib/project-helpers";
import { cn } from "@/lib/utils";

export default function ProjectsClient({ projectsData }: { projectsData: Project[] }) {
    const [activeFilter, setActiveFilter] = useState<ProjectFilterId>("all");

    const filteredProjects = useMemo(() => {
        if (activeFilter === "all") return projectsData;
        return projectsData.filter((project) =>
            getProjectFilterBuckets(project).includes(activeFilter)
        );
    }, [projectsData, activeFilter]);

    return (
        <main id="projects-archive" className="flex-1">
            {/* Page Header & Filter Bar */}
            <section className="max-w-7xl mx-auto px-4 md:px-12 pt-10 md:pt-20 pb-8">
                <div className="flex flex-col items-start gap-6">
                    <div className="flex flex-col gap-2 max-w-3xl">
                        <span className="type-label-md text-cta tabular-nums">
                            ARCHIVE &middot; {projectsData.length} SHIPPED PRODUCTS
                        </span>
                        <h1 className="type-display-lg text-on-surface text-balance">
                            All <em className="italic font-normal">Projects</em>
                        </h1>
                        <p className="type-body-lg text-on-surface-variant text-pretty max-w-prose">
                            A collection of web applications, mobile apps, and digital platforms&mdash;each built
                            around a specific product problem and user flow.
                        </p>
                    </div>

                    {/* Interactive Category Filter Chips */}
                    <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4 border-t border-outline-variant">
                        <div
                            className="flex flex-wrap items-center gap-2"
                            role="group"
                            aria-label="Filter projects by category"
                        >
                            {PROJECT_FILTERS.map((filter) => {
                                const isActive = activeFilter === filter.id;
                                return (
                                    <button
                                        key={filter.id}
                                        type="button"
                                        onClick={() => setActiveFilter(filter.id)}
                                        aria-pressed={isActive}
                                        className={cn(
                                            "px-4 py-1.5 rounded-full border type-label-md transition-all duration-150 ease-out cursor-pointer active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
                                            isActive
                                                ? "bg-cta text-on-cta border-cta"
                                                : "bg-surface-container-low text-on-surface border-outline-variant hover:bg-surface-container hover:border-outline"
                                        )}
                                    >
                                        {filter.label}
                                    </button>
                                );
                            })}
                        </div>

                        <span className="type-label-md text-on-surface-variant tabular-nums shrink-0">
                            Showing {filteredProjects.length} of {projectsData.length}
                        </span>
                    </div>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="max-w-7xl mx-auto px-4 md:px-12 pb-16 md:pb-20">
                {filteredProjects.length === 0 ? (
                    <div className="bg-surface-container-low border border-outline-variant rounded-xl p-10 text-center flex flex-col items-center gap-3">
                        <p className="type-title-md text-on-surface">No projects in this category yet.</p>
                        <button
                            type="button"
                            onClick={() => setActiveFilter("all")}
                            className="btn-cta px-5 py-2 type-label-lg cursor-pointer"
                        >
                            Show all projects
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                        {filteredProjects.map((project, idx) => (
                            <Reveal key={project.slug} delay={Math.min(idx % 3, 2) * 70} className="h-full">
                                <ProjectCard {...project} />
                            </Reveal>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}
