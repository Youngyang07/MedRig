"use client";

import { useCallback, useSyncExternalStore } from "react";

import {
  getServerSnapshot,
  getSnapshot,
  setStoredLevel,
  subscribe,
} from "@/lib/level-store";
import { LEARNING_LEVELS, LEVEL_META, type LearningLevel } from "@/lib/content-types";

/**
 * Reads the learner's study level.
 *
 * The level changes every description in the app, so it has to be shared
 * and it has to persist — a nursing student should not re-pick it on
 * every visit. It lives in `@/lib/level-store` rather than in React
 * state, so there is no provider to mount: server rendering stays safe
 * and open tabs stay in step.
 */
export function useLevel(): {
  level: LearningLevel;
  setLevel: (level: LearningLevel) => void;
} {
  const level = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const setLevel = useCallback((next: LearningLevel) => setStoredLevel(next), []);
  return { level, setLevel };
}

/** Segmented control for choosing the study level. */
export function LevelSwitcher({ compact = false }: { compact?: boolean }) {
  const { level, setLevel } = useLevel();

  return (
    <div
      role="radiogroup"
      aria-label="Study level"
      className="inline-flex rounded-lg border border-slate-200 bg-slate-100/80 p-0.5 dark:border-slate-700 dark:bg-slate-800/80"
    >
      {LEARNING_LEVELS.map((candidate) => {
        const active = candidate === level;
        return (
          <button
            key={candidate}
            type="button"
            role="radio"
            aria-checked={active}
            title={LEVEL_META[candidate].audience}
            onClick={() => setLevel(candidate)}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors sm:px-3 ${
              active
                ? "bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            }`}
          >
            {compact ? LEVEL_META[candidate].short : LEVEL_META[candidate].label}
          </button>
        );
      })}
    </div>
  );
}
