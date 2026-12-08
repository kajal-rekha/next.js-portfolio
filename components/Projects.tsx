"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ProjectsData, type Project, type ProjectCategory } from "@/lib/projects";
import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import Reveal from "./Reveal";

type FilterOption = "All" | ProjectCategory;

const filterCategories: FilterOption[] = [
  "All",
  "SaaS",
  "eCommerce",
  "Full-Stack",
  "Chatbot",
];

type ProjectsProps = {
  limit?: number;
};

const Projects = ({ limit }: ProjectsProps) => {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("All");
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    let active = true;
    import("aos").then(({ default: AOS }) => {
      if (active) {
        AOS.refreshHard();
      }
    });

    return () => {
      active = false;
    };
  }, [activeCategory]);

  const filteredProjects = useMemo(() => {
    const base =
      activeCategory === "All"
        ? ProjectsData
        : ProjectsData.filter((project) => project.category === activeCategory);

    return limit ? base.slice(0, limit) : base;
  }, [activeCategory, limit]);

  const categoryCounts = useMemo(() => {
    return filterCategories.reduce<Record<FilterOption, number>>(
      (acc, category) => {
        acc[category] =
          category === "All"
            ? ProjectsData.length
            : ProjectsData.filter((p) => p.category === category).length;
        return acc;
      },
      { All: 0, SaaS: 0, eCommerce: 0, "Full-Stack": 0, Chatbot: 0 },
    );
  }, []);

  const [featuredProject, ...supportingProjects] = filteredProjects;

  const renderTags = (tags: string[], count = 5) => {
    const visibleTags = tags.slice(0, count);
    const extraCount = tags.length - visibleTags.length;

    return (
      <div className="flex flex-wrap gap-2">
        {visibleTags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-600"
          >
            {tag}
          </span>
        ))}
        {extraCount > 0 && (
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-400">
            +{extraCount}
          </span>
        )}
      </div>
    );
  };

  const renderActions = (project: Project, compact = false) => {
    const hasDistinctRepos =
      Boolean(project.frontEndLink) &&
      Boolean(project.backendLink) &&
      project.frontEndLink !== project.backendLink;
    const singleRepo =
      project.repoLink || (!hasDistinctRepos ? project.frontEndLink : undefined);

    return (
      <div className="flex flex-wrap items-center gap-2">
        <a
          href={project.liveLink}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-lg bg-blue py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue/90 ${
            compact ? "px-3.5" : "px-4"
          }`}
        >
          Live Site
          <ExternalLink size={13} />
        </a>

        {singleRepo ? (
          <a
            href={singleRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-600 transition-all duration-200 hover:border-blue hover:text-blue"
          >
            <Github size={13} />
            Source Code
          </a>
        ) : (
          <>
            {project.frontEndLink && (
              <a
                href={project.frontEndLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-600 transition-all duration-200 hover:border-blue hover:text-blue"
              >
                <Github size={13} />
                Frontend
              </a>
            )}
            {project.backendLink && (
              <a
                href={project.backendLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-600 transition-all duration-200 hover:border-blue hover:text-blue"
              >
                <Github size={13} />
                Backend
              </a>
            )}
          </>
        )}
      </div>
    );
  };

  return (
    <section id="projects" className="section-shell scroll-mt-20 bg-white">
      <div className="wrapper">
        {/* ================= SECTION HEADER ================= */}
        <Reveal animation="fade-up">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-kicker">Selected Work</p>

              <h2 className="section-title text-left">
                Projects I&apos;ve Built
              </h2>

              <p className="section-copy max-w-xl">
                A selection of full-stack applications, SaaS products, and
                real-world web projects I&apos;ve designed and developed.
              </p>
            </div>

            <a
              href="https://github.com/kajal-rekha"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary transition-colors duration-200 hover:text-blue"
            >
              <Github size={16} />
              Explore GitHub
            </a>
          </div>
        </Reveal>

        {/* ================= CATEGORY FILTER ================= */}
        <Reveal animation="fade-up" delay={100}>
          <div
            className="mt-8 flex flex-wrap items-center gap-2.5"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {filterCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? "border-primary bg-primary text-white shadow-md shadow-primary/20"
                      : "border-slate-200 bg-white text-slate-600 hover:border-blue hover:text-blue"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      isActive
                        ? "bg-white/15 text-white"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* ================= PROJECTS ================= */}
        {featuredProject ? (
          <>
            {/* ================= FEATURED PROJECT ================= */}
            <Reveal
              key={`featured-${activeCategory}-${featuredProject.title}`}
              animation="fade-up"
              delay={120}
            >
              <article className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_40px_rgba(33,24,68,0.06)]">
                <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
                  {/* IMAGE */}
                  <div className="flex items-center bg-slate-50 p-4 sm:p-6">
                    <a
                      href={featuredProject.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${featuredProject.title} live preview`}
                      className="group/img relative block aspect-[16/11] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-900"
                    >
                      <Image
                        src={featuredProject.image}
                        alt={`${featuredProject.title} screenshot`}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-primary/25 opacity-0 backdrop-blur-[1px] transition-opacity duration-300 group-hover/img:opacity-100">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-primary shadow-lg">
                          Open Live Preview
                          <ExternalLink size={13} />
                        </span>
                      </div>
                    </a>
                  </div>

                  {/* CONTENT */}
                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-md bg-blue/10 px-3 py-1 text-xs font-bold text-blue">
                        01
                      </span>

                      <span className="rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-700">
                        ★ Featured Project
                      </span>

                      <span className="rounded-full bg-blue/10 px-2.5 py-1 text-[11px] font-semibold text-blue">
                        {featuredProject.category}
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                      {featuredProject.title}
                    </h3>

                    <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
                      {featuredProject.desc}
                    </p>

                    {/* KEY HIGHLIGHTS */}
                    {featuredProject.highlights.length > 0 && (
                      <ul className="mt-5 space-y-2">
                        {featuredProject.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-center gap-2.5 text-xs font-medium text-slate-600"
                          >
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* TAGS */}
                    <div className="mt-6">
                      {renderTags(featuredProject.tags, 6)}
                    </div>

                    {/* ACTIONS */}
                    <div className="mt-7">{renderActions(featuredProject)}</div>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* ================= SUPPORTING PROJECTS ================= */}
            {supportingProjects.length > 0 && (
              <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {supportingProjects.map((project: Project, index) => (
                  <Reveal
                    key={`${activeCategory}-${project.title}`}
                    animation="fade-up"
                    delay={(index % 3) * 110}
                    className="h-full"
                  >
                    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_14px_35px_rgba(33,24,68,0.08)]">
                      {/* IMAGE */}
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} live preview`}
                        className="relative block h-56 overflow-hidden bg-slate-100 md:h-60"
                      >
                        <Image
                          src={project.image}
                          alt={`${project.title} project screenshot`}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />

                        <span className="absolute left-4 top-4 z-10 rounded-md border border-slate-200 bg-white/95 px-2.5 py-1 text-[11px] font-bold text-primary shadow-sm">
                          {String(index + 2).padStart(2, "0")}
                        </span>

                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-primary/25 opacity-0 backdrop-blur-[1px] transition-opacity duration-300 group-hover:opacity-100">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-primary shadow-lg">
                            Live Preview
                            <ExternalLink size={12} />
                          </span>
                        </div>
                      </a>

                      {/* CONTENT */}
                      <div className="flex flex-1 flex-col p-5">
                        <span className="mb-2 w-fit rounded-full bg-blue/10 px-2.5 py-1 text-[11px] font-semibold text-blue">
                          {project.category}
                        </span>

                        <h3 className="text-lg font-bold leading-snug text-primary transition-colors duration-200 group-hover:text-blue">
                          {project.title}
                        </h3>

                        <p className="mt-2 line-clamp-3 text-sm leading-5 text-slate-500">
                          {project.desc}
                        </p>

                        {/* TAGS */}
                        <div className="mt-auto pt-5">
                          {renderTags(project.tags, 4)}
                        </div>

                        {/* ACTIONS */}
                        <div className="mt-5">
                          {renderActions(project, true)}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-200 bg-slate-50 py-16 text-center">
            <p className="text-sm font-medium text-slate-500">
              No projects found in this category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
