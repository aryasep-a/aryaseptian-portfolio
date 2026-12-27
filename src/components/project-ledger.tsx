"use client";

import Link from "next/link";
import { useState } from "react";
import type { ProjectMeta } from "@/content/projects";

type Filter = "all" | "spotlight" | "2020" | "2023" | "2024" | "2025" | "2026";

const filters: { value: Filter; label: string; count: number }[] = [
  { value: "all", label: "Semua", count: 11 },
  { value: "spotlight", label: "Spotlight 4", count: 4 },
  { value: "2020", label: "2020", count: 1 },
  { value: "2023", label: "2023", count: 1 },
  { value: "2024", label: "2024", count: 1 },
  { value: "2025", label: "2025", count: 2 },
  { value: "2026", label: "2026", count: 6 },
];

export function ProjectLedger({ projects }: { projects: ProjectMeta[] }) {
  const [filter, setFilter] = useState<Filter>("all");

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
        {visible.map((project) => (
          <article
            key={project.slug}
            className="project-card"
            data-reveal
            data-year={project.year}
            data-featured={project.featured ? "true" : "false"}
          >
            <Link href={`/work/${project.slug}`} className="project-card-link">
              <div className="card-topline">
                <span className="card-index">{project.index}</span>
                <span className="status-pill">{project.statusLabel}</span>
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
              <span className="card-link">Buka sheet →</span>
            </Link>
          </article>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="empty-state">
          Tidak ada project di filter ini. Coba filter lain.
        </p>
      ) : null}
    </div>
  );
}