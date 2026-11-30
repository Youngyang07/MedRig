import type { BodySystem, SystemId } from "@/lib/content-types";

import { anatomy } from "@/lib/content/anatomy";

/**
 * Anatomy's topics, under their body-system names.
 *
 * The 3D viewer and the explorer are anatomy-specific, so they read
 * from here rather than from the whole-platform content index.
 */
export const SYSTEMS: readonly BodySystem[] = anatomy.topics;

const SYSTEM_BY_ID = new Map<SystemId, BodySystem>(
  SYSTEMS.map((s) => [s.id as SystemId, s]),
);

export function getSystem(id: string): BodySystem | undefined {
  return SYSTEM_BY_ID.get(id as SystemId);
}

/** All anatomical structures, flattened. */
export const ALL_STRUCTURES = SYSTEMS.flatMap((s) => s.entries);

const STRUCTURE_BY_ID = new Map(ALL_STRUCTURES.map((s) => [s.id, s]));

export function getStructure(id: string) {
  return STRUCTURE_BY_ID.get(id);
}
