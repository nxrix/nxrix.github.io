import { mkdir, readdir, readFile, writeFile, unlink } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const dir = path.join(root, "_notebooks");
const fallback = path.join(here, "notebooks.json");

const api = "https://api.observablehq.com/documents/@nxrix";

let notebooks;

try {
  const response = await fetch(api);
  if (!response.ok) throw new Error("Observable API unavailable");
  notebooks = await response.json();
} catch {
  notebooks = JSON.parse(await readFile(fallback, "utf8"));
}

if (!notebooks?.length) throw new Error("No notebooks found");

// Create Markdown files
await mkdir(dir, { recursive: true });

const slugs = new Set();

for (const d of notebooks) {
  if (
    d.type !== "notebook_reader" ||
    d.publish_level !== "public"
  ) continue;

  const slug = d.slug;
  slugs.add(slug);

  const file = path.join(dir, `${slug}.md`);

  let old = "";
  try {
    old = await readFile(file, "utf8");
  } catch {}

  const frontmatter = old.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  const description = frontmatter?.[1]
    .match(/^description:.*$/m)?.[0];

  const body = frontmatter
    ? old.slice(frontmatter[0].length)
    : "";

  const content = [
    "---",
    "layout: notebook",
    `title: ${JSON.stringify(d.title)}`,
    `notebook: "@nxrix/${slug}"`,
    description,
    `thumbnail: "https://static.observableusercontent.com/thumbnail/${d.thumbnail}.jpg"`,
    "---",
    body
  ].filter(Boolean).join("\n") + "\n";

  if (content !== old) {
    await writeFile(file, content);
    console.log(old ? "Updated:" : "Added:", slug);
  }
}

// Delete notebooks no longer in Observable
for (const file of await readdir(dir)) {
  if (!file.endsWith(".md")) continue;

  const slug = file.slice(0, -3);

  if (!slugs.has(slug)) {
    await unlink(path.join(dir, file));
    console.log("Deleted:", slug);
  }
}

console.log("Sync complete!");
