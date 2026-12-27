"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import type { ProjectMeta } from "@/content/projects";

const ease = [0.22, 1, 0.36, 1] as const;

function statusDotClass(status: ProjectMeta["status"]): string {
  switch (status) {
    case "active":
      return "dot--active";
    case "freeze":
      return "dot--freeze";
    case "archived":
      return "dot--archived";
    default:
      return "dot--private";
  }
}

type Filter = string;

export function ProjectLedger({ projects }: { projects: ProjectMeta[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const reduce = useReducedMotion();

  const filters = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of projects) {
      const year = String(project.year);
      counts.set(year, (counts.get(year) ?? 0) + 1);
    }

    return [
      { value: "all", label: "Semua", count: projects.length },
      {
        value: "spotlight",
        label: `Spotlight ${projects.filter((project) => project.featured).length}`,
        count: projects.filter((project) => project.featured).length,
      },
      ...[...counts.entries()]
        .sort(([a], [b]) => Number(b) - Number(a))
        .map(([year, count]) => ({ value: year, label: year, count })),
    ];
  }, [projects]);

  const visible = projects.filter((project) => {
    if (filter === "all") return true;
    if (filter === "spotlight") return Boolean(project.featured);
    return project.year === filter;
  });

  return (
    <div className="ledger">
      <div className="filter-bar" role="group" aria-label="Filter proyek">
        {filters.map((item) => (
          <button
            key={item.value}
            type="button"
            className={filter === item.value ? "filter-chip is-active" : "filter-chip"}
            aria-pressed={filter === item.value}
            onClick={() => setFilter(item.value)}
          >
            {item.label}
            <span className="filter-count">{item.count}</span>
          </button>
        ))}
      </div>

      <p className="ledger-count" aria-live="polite">
        {visible.length} dari {projects.length} project
      </p>

      <div className="project-grid">
        <AnimatePresence>
          {visible.map((project, index) => (
            <motion.article
              key={project.slug}
              layout
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{
                duration: reduce ? 0 : 0.35,
                delay: reduce ? 0 : index * 0.035,
                ease,
              }}
              className="project-card"
              data-year={project.year}
              data-featured={project.featured ? "true" : "false"}
            >
              <Link href={`/work/${project.slug}`} className="project-card-link">
                <div className="card-topline">
                  <span className="card-index">{project.index}</span>
                  <span className="status-pill">
                    <span className={`dot ${statusDotClass(project.status)}`} aria-hidden="true"></span>
                    {project.statusLabel}
                  </span>
                </div>
                <h3>{project.title}</h3>
                <p className="card-scope">{project.scope}</p>
                <p className="card-summary">{project.summary}</p>
                <div className="card-meta">
                  <span>{project.visibility}</span>
                  <span>{project.year}</span>
                </div>
                <div className="card-tags">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <span className="card-link">
                  Buka sheet <ArrowUpRight size={13} aria-hidden="true" />
                </span>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {visible.length === 0 ? (
        <p className="empty-state">
          Tidak ada project di filter ini. Coba filter lain.
        </p>
      ) : null}
    </div>
  );
}