"use client";

import Link from "next/link";
import type { ProjectMeta } from "@/content/projects";
import { StatusStamp } from "./status-stamp";

function WorkRow({ project }: { project: ProjectMeta }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="work-row"
      data-status={project.status}
      data-visibility={project.visibility}
    >
      <span className="work-index">{project.index}</span>
      <div className="work-main">
        <div className="work-title-row">
          <h3>{project.title}</h3>
          <StatusStamp status={project.status} label={project.statusLabel} />
        </div>
        <p className="work-summary">{project.summary}</p>
        <div className="work-meta">
          <span className="work-scope">{project.scope}</span>
          <div className="work-tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="work-facts">
        {project.metrics.slice(0, 2).map((metric) => (
          <div className="work-fact" key={metric.label}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
          </div>
        ))}
      </div>
      <span className="work-arrow" aria-hidden="true">
        ↗
      </span>
    </Link>
  );
}

export function WorkLedger({ projects }: { projects: ProjectMeta[] }) {
  return (
    <div className="work-ledger">
      {projects.map((project) => (
        <WorkRow key={project.slug} project={project} />
      ))}
      {projects.length === 0 && (
        <p className="empty-state">Belum ada proyek untuk filter ini.</p>
      )}
    </div>
  );
}