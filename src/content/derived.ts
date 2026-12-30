import { fieldNotes, noteCounts } from "./notes";
import { projects, spotlightProjects } from "./projects";
import { topLevelRouteCount } from "./routes";

function countByYear<T extends { year: string }>(items: T[]) {
  return items.reduce<Record<string, number>>((acc, item) => {
    acc[item.year] = (acc[item.year] ?? 0) + 1;
    return acc;
  }, {});
}

export const derived = {
  projects: projects.length,
  notes: fieldNotes.length,
  notesPublic: noteCounts.public,
  notesPrivate: noteCounts.private,
  spotlight: spotlightProjects.length,
  topLevelRoutes: topLevelRouteCount,
  contentRoutes: topLevelRouteCount + projects.length,
  // Static export also emits /404 and /_not-found; sitemap.xml/robots.txt are XML, not HTML pages.
  htmlPages: topLevelRouteCount + projects.length + 2,
  projectsByYear: countByYear(projects),
  notesByYear: countByYear(fieldNotes),
};