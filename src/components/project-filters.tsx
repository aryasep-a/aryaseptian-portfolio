"use client";

import { useState } from "react";
import type { ProjectMeta } from "@/content/projects";
import { WorkLedger } from "./work-ledger";

const filters = [
  { key: "all", label: "Semua" },
  { key: "public", label: "Publik" },
  { key: "archived", label: "Diarsipkan" },
  { key: "private", label: "Privat" },
] as const;

type FilterKey = (typeof filters)[number]["key"];

export function ProjectFilters({ projects }: { projects: ProjectMeta[] }) {
  const [active, setActive] = useState<FilterKey>("all");

  const visible = projects.filter((project) => {
    if (active === "all") return true;
    if (active === "public") return project.visibility === "Publik";
    if (active === "archived") return project.status === "archived";
    return project.status === "private";
  });

  return (
    <div className="project-filters">
      <div className="filters" role="group" aria-label="Filter proyek">
        {filters.map((filter) => {
          const count =
            filter.key === "all"
              ? projects.length
              : filter.key === "public"
                ? projects.filter((project) => project.visibility === "Publik").length
                : filter.key === "archived"
                  ? projects.filter((project) => project.status === "archived").length
                  : projects.filter((project) => project.status === "private").length;

          return (
            <button
              key={filter.key}
              type="button"
              className={`filter ${active === filter.key ? "is-active" : ""}`}
              aria-pressed={active === filter.key}
              onClick={() => setActive(filter.key)}
            >
              {filter.label}
              <span>{count}</span>
            </button>
          );
        })}
      </div>
      <p className="filters-count" role="status">
        {visible.length} proyek ditampilkan
      </p>
      <WorkLedger projects={visible} />
    </div>
  );
}