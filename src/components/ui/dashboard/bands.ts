import type { Mastery } from "@/lib/study/scheduler";

/**
 * The mastery bands in scale order, with the token each one paints with.
 *
 * Order matters: it is the order of the segmented bar, the legend and
 * the table, so all three read the same way round.
 */
export const BANDS: readonly { id: Mastery; label: string; color: string }[] = [
  { id: "new", label: "Not started", color: "var(--band-new)" },
  { id: "learning", label: "Learning", color: "var(--band-learning)" },
  { id: "familiar", label: "Familiar", color: "var(--band-familiar)" },
  { id: "mastered", label: "Mastered", color: "var(--band-mastered)" },
] as const;
