import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const exists = (file) => fs.existsSync(path.join(root, file));

const projectSource = read("src/content/projects.ts");
const notesSource = read("src/content/notes.ts");

const projectSlugs = [...projectSource.matchAll(/^    slug: "([^"]+)",/gm)].map(
  (match) => match[1],
);
const noteSlugs = [...notesSource.matchAll(/^    slug: "([^"]+)",/gm)].map(
  (match) => match[1],
);

if (new Set(projectSlugs).size !== projectSlugs.length) {
  console.error("COUNT CHECK FAIL: duplicate project slugs");
  process.exit(1);
}
if (new Set(noteSlugs).size !== noteSlugs.length) {
  console.error("COUNT CHECK FAIL: duplicate note slugs");
  process.exit(1);
}

if (!exists("dist/work/index.html")) {
  console.error("COUNT CHECK FAIL: dist/work/index.html missing; run npm run build first");
  process.exit(1);
}

const ledger = read("dist/work/index.html");
const cardCount = (ledger.match(/class="project-card"/g) ?? []).length;
if (cardCount !== projectSlugs.length) {
  console.error(
    `COUNT CHECK FAIL: ledger renders ${cardCount} project cards, source has ${projectSlugs.length}`,
  );
  process.exit(1);
}

const missingProjectPages = projectSlugs.filter(
  (slug) => !exists(`dist/work/${slug}/index.html`),
);
if (missingProjectPages.length > 0) {
  console.error(
    `COUNT CHECK FAIL: missing case-study pages: ${missingProjectPages.join(", ")}`,
  );
  process.exit(1);
}

const notesHtml = read("dist/notes/index.html");
const noteCardCount = (notesHtml.match(/class="note-card"/g) ?? []).length;
if (noteCardCount !== noteSlugs.length) {
  console.error(
    `COUNT CHECK FAIL: notes page renders ${noteCardCount} cards, source has ${noteSlugs.length}`,
  );
  process.exit(1);
}

const topLevel = ["/", "/work", "/journey", "/notes", "/manual", "/lab", "/contact"];
const missingTopLevel = topLevel.filter(
  (route) =>
    !exists(
      route === "/"
        ? "dist/index.html"
        : `dist${route === "/work" ? "/work/index.html" : `${route}/index.html`}`,
    ),
);
if (missingTopLevel.length > 0) {
  console.error(`COUNT CHECK FAIL: missing top-level pages: ${missingTopLevel.join(", ")}`);
  process.exit(1);
}

if (!exists("dist/404/index.html") || !exists("dist/_not-found/index.html")) {
  console.error("COUNT CHECK FAIL: missing 404/_not-found output");
  process.exit(1);
}

console.log(
  `COUNT CHECK OK: projects=${projectSlugs.length} notes=${noteSlugs.length} ledger=${cardCount} noteCards=${noteCardCount} htmlPages=${topLevel.length + projectSlugs.length + 2}`,
);