import type { BodySystem, SystemId } from "@/lib/anatomy/types";

import { cardiovascular } from "@/lib/anatomy/systems/cardiovascular";
import { digestive } from "@/lib/anatomy/systems/digestive";
import { muscular } from "@/lib/anatomy/systems/muscular";
import { nervous } from "@/lib/anatomy/systems/nervous";
import { respiratory } from "@/lib/anatomy/systems/respiratory";
import { skeletal } from "@/lib/anatomy/systems/skeletal";
import { urinary } from "@/lib/anatomy/systems/urinary";

/**
 * Every system MedRig covers, in a stable teaching order rather than
 * alphabetical order — skeletal and muscular first because that is how
 * every anatomy syllabus opens, then the viscera.
 */
export const SYSTEMS: readonly BodySystem[] = [
  skeletal,
  muscular,
  cardiovascular,
  respiratory,
  nervous,
  digestive,
  urinary,
] as const;

const SYSTEM_BY_ID = new Map<SystemId, BodySystem>(SYSTEMS.map((s) => [s.id, s]));

export function getSystem(id: string): BodySystem | undefined {
  return SYSTEM_BY_ID.get(id as SystemId);
}

/** All structures across all systems, flattened. */
export const ALL_STRUCTURES = SYSTEMS.flatMap((s) => s.structures);

const STRUCTURE_BY_ID = new Map(ALL_STRUCTURES.map((s) => [s.id, s]));

export function getStructure(id: string) {
  return STRUCTURE_BY_ID.get(id);
}

/**
 * Case-insensitive search over name, Latin name and summary.
 *
 * Deliberately simple substring matching: the corpus is small enough
 * that a fuzzy index would add a dependency and a ranking surprise for
 * no measurable gain. Revisit if the structure count passes a few hundred.
 */
export function searchStructures(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return ALL_STRUCTURES.filter((s) =>
    [s.name, s.latin ?? "", s.summary].some((field) => field.toLowerCase().includes(q)),
  );
}

export { cardiovascular, digestive, muscular, nervous, respiratory, skeletal, urinary };
