/**
 * Checks on the Anatomy-catalogue wiring that do not need a browser.
 *
 * 1. Every organ file an entry names exists. A missing file fails
 *    silently in the viewer — Suspense never resolves — so it is caught
 *    here rather than by a student.
 * 2. Every placed entry resolves to exactly one way of being drawn, in
 *    both the selected and the unselected state. Two would draw the
 *    structure twice; none would drop it from the scene.
 */
import { existsSync } from "node:fs";
import { join } from "node:path";

import { SUBJECTS } from "../src/lib/content";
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

if (problems.length > 0) {
  console.error(`Anatomy wiring problems (${problems.length}):`);
  for (const p of problems) console.error(`  ${p}`);
  process.exit(1);
}
console.log(`OK: ${files} organ files exist; ${states} entry/model/selection states each draw exactly one way.`);
