"use client";

import type { LearningLevel } from "@/lib/content-types";

/** Shared content depth; academic programmes are disciplines, not UI modes. */
export function useLevel(): { level: LearningLevel } {
  return { level: "mbbs" };
}
