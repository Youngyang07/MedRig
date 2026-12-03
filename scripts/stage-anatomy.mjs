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
  if (!match) continue;
  const directory = join(target, "previews", sex);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, id + ".webp"), Buffer.from(match[1], "base64"));
}
