#!/usr/bin/env node
/**
 * Stage the organ catalogue into `public/` before a build.
 *
 * The catalogue lives at the repository root rather than under `public/`
 * because it is 122 MB and copying it in would double the repository.
 * It used to be bridged with a tracked symlink at `public/anatomy`, but
 * Vercel copies `public/` into the deployment output and a symlink that
 * points outside it resolves to copying a directory into itself:
 *
 *   Error: [BUILD_FAILED] Cannot copy '../anatomy' to a subdirectory of
 *   itself, '../anatomy'.
 *
 * So the bridge is made at build time instead. `public/anatomy` is now a
 * real directory, gitignored, produced here — the repository stays one
 * copy, and the deployment gets real files.
 *
 * Idempotent: safe to run before every build and before `next dev`.
 */
import { cp, stat, readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "anatomy");
const target = join(root, "public", "anatomy");

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

if (!(await exists(source))) {
  // A checkout without the catalogue still builds; the viewer falls back
  // to the whole-body models and the primitives, as it does for any
  // structure the catalogue does not cover.
  console.warn("[stage-anatomy] no anatomy/ directory — skipping");
  process.exit(0);
}

await cp(source, target, { recursive: true, force: true });
console.log(`[stage-anatomy] staged anatomy/ -> public/anatomy`);

const catalogue = await readFile(join(source, "catalog.js"), "utf8");
const records = JSON.parse(catalogue.trim().replace(/^const MedRigOrgans\s*=\s*/, "").replace(/;$/, ""));
for (const { id, sex, thumbnail } of records) {
  if (!/^[a-z0-9_-]+$/.test(id) || !["male", "female"].includes(sex)) {
    throw new Error("Invalid anatomy catalogue path");
  }
  const match = /^data:image\/webp;base64,(.+)$/.exec(thumbnail);
  if (!match) throw new Error("Missing rendered thumbnail for " + sex + "/" + id);
  for (const extension of [".glb", ".png"]) {
    if (!(await stat(join(source, sex, id + extension))).size) throw new Error("Empty organ asset: " + id + extension);
  }
  const directory = join(target, "previews", sex);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, id + ".webp"), Buffer.from(match[1], "base64"));
}

const { stageReferences } = await import("./stage-references.mjs");
const { renderOrganCards, renderPhases } = await import("./render-phases.mjs");
const { bodies, lessons } = stageReferences(root);
renderOrganCards(root, records);
const phases = renderPhases(root, bodies);
const organs = records.map(({ id, sex, name, system }) => ({ id, sex, name, system }));
const surfaces = Object.fromEntries(Object.entries(bodies).map(([sex, parts]) => [sex, parts.length]));
await writeFile(join(root, "public/reference/catalogue.json"), JSON.stringify({ organs, lessons, surfaces }));
console.log("[stage-anatomy] verified", organs.length, "organs,", surfaces,
  "surfaces,", phases, "simulation frames and", lessons.length, "course activities");
