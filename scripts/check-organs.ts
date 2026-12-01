/**
 * Checks on the Anatomy-catalogue wiring that do not need a browser.
 *
 * 1. Every organ file an entry names exists. A missing file fails
 *    silently in the viewer — Suspense never resolves — so it is caught
 *    here rather than by a student.
 * 2. Every placed entry resolves to exactly one way of being drawn, in
 *    both the selected and the unselected state. Two would draw the
 *    structure twice; none would drop it from the scene.
 * 3. Every structure a simulation step highlights exists. A typo here
 *    is invisible: the step plays, and simply highlights nothing.
 */
import { existsSync } from "node:fs";
import { join } from "node:path";

import { SUBJECTS } from "../src/lib/content";
import { PHYSIOLOGY_MODULES } from "../src/lib/content/physiology";
import { BODY_MODELS, type BodyModelId, type Entry } from "../src/lib/content-types";

const root = join(import.meta.dirname, "..");
const problems: string[] = [];
let files = 0;
let states = 0;

const organs = (e: Entry, m: BodyModelId) => e.organs?.[m] ?? [];
const nodes = (e: Entry, m: BodyModelId) => e.meshNodes?.[m] ?? [];

for (const subject of SUBJECTS) {
  for (const topic of subject.topics) {
    for (const entry of topic.entries) {
      for (const { id: model } of BODY_MODELS) {
        for (const organ of organs(entry, model)) {
          files++;
          if (!existsSync(join(root, "anatomy", model, `${organ}.glb`))) {
            problems.push(`missing file: ${entry.id} (${model}) -> anatomy/${model}/${organ}.glb`);
          }
        }

        if (!entry.placement && nodes(entry, model).length === 0) continue;

        // Mirrors AnatomyScene's partition for both selection states.
        for (const selected of [true, false]) {
          states++;
          const drawsOrgan = organs(entry, model).length > 0 && selected;
          const tiers = [
            drawsOrgan,
            !drawsOrgan && nodes(entry, model).length > 0,
            !drawsOrgan && nodes(entry, model).length === 0 && Boolean(entry.placement),
          ].filter(Boolean).length;
          if (tiers !== 1) {
            problems.push(
              `${entry.id} (${model}, ${selected ? "selected" : "unselected"}) draws ${tiers} ways`,
            );
          }
        }
      }
    }
  }
}

// 3. Simulation highlights must name real entries.
const entryIds = new Set<string>();
for (const subject of SUBJECTS)
  for (const topic of subject.topics) for (const entry of topic.entries) entryIds.add(entry.id);

let highlights = 0;
for (const mod of PHYSIOLOGY_MODULES) {
  for (const step of mod.steps) {
    for (const id of step.highlights ?? []) {
      highlights++;
      if (!entryIds.has(id)) {
        problems.push(`simulation "${mod.id}" step "${step.id}" highlights unknown entry "${id}"`);
      }
    }
  }
}

if (problems.length > 0) {
  console.error(`Anatomy wiring problems (${problems.length}):`);
  for (const p of problems) console.error(`  ${p}`);
  process.exit(1);
}
console.log(
  `OK: ${files} organ files exist; ${states} entry/model/selection states each draw exactly one way; ` +
    `${highlights} simulation highlights across ${PHYSIOLOGY_MODULES.length} modules all name real entries.`,
);
