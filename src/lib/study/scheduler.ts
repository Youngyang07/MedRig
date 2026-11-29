/**
 * Spaced repetition scheduling.
 *
 * A compact SM-2 variant: each item carries an ease factor, a current
 * interval and a due date, and every review multiplies the interval by
 * the ease. Getting an item wrong resets it to be re-asked in the same
 * session rather than pushing it a day out — forgetting something and
 * then not seeing it again until tomorrow is how facts stay forgotten.
 *
 * Written from scratch rather than pulling in a library: the whole
 * algorithm is forty lines, and owning it means the grading buttons and
 * the mastery bands can be tuned to how students actually revise
 * anatomy without fighting someone else's abstraction.
 *
 * Pure functions only — no storage, no clock of its own. The caller
 * passes `now`, which keeps this exactly testable.
 */

export type Grade = "again" | "hard" | "good" | "easy";

/** SM-2 quality values for each button. */
const QUALITY: Record<Grade, number> = {
  again: 1,
  hard: 3,
  good: 4,
  easy: 5,
};

export const MIN_EASE = 1.3;
export const DEFAULT_EASE = 2.5;
export const DAY_MS = 86_400_000;

/** Review state for a single item. */
export interface ItemState {
  /** Ease factor; higher means intervals grow faster. */
  ease: number;
  /** Current interval in days. 0 means "still being learned". */
  intervalDays: number;
  /** Epoch ms when this item next falls due. */
  due: number;
  /** Consecutive successful reviews. Reset to 0 on a lapse. */
  reps: number;
  /** How many times this item has been forgotten after being learned. */
  lapses: number;
  /** Epoch ms of the last review, or null if never reviewed. */
  lastReviewed: number | null;
}

export function newItemState(now: number): ItemState {
  return {
    ease: DEFAULT_EASE,
    intervalDays: 0,
    due: now,
    reps: 0,
    lapses: 0,
    lastReviewed: null,
  };
}

/**
 * Apply a grade and return the next state.
 *
 * `again` sends the item to the back of the current session (due in a
 * minute) instead of scheduling it for tomorrow, so the learner gets a
 * second attempt while the correction is still fresh.
 */
export function review(state: ItemState, grade: Grade, now: number): ItemState {
  const q = QUALITY[grade];

  // Standard SM-2 ease adjustment, floored so an item can never become
  // so hard that its interval stops growing at all.
  const ease = Math.max(
    MIN_EASE,
    state.ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)),
  );

  if (grade === "again") {
    return {
      ease,
      intervalDays: 0,
      due: now + 60_000,
      reps: 0,
      lapses: state.lapses + (state.reps > 0 ? 1 : 0),
      lastReviewed: now,
    };
  }

  let intervalDays: number;
  if (state.reps === 0) {
    intervalDays = grade === "easy" ? 3 : 1;
  } else if (state.reps === 1) {
    intervalDays = grade === "hard" ? 3 : 6;
  } else {
    const factor = grade === "hard" ? 1.2 : ease;
    intervalDays = Math.max(1, Math.round(state.intervalDays * factor));
  }

  return {
    ease,
    intervalDays,
    due: now + intervalDays * DAY_MS,
    reps: state.reps + 1,
    lapses: state.lapses,
    lastReviewed: now,
  };
}

export function isDue(state: ItemState, now: number): boolean {
  return state.due <= now;
}

export type Mastery = "new" | "learning" | "familiar" | "mastered";

/**
 * Mastery band for progress display.
 *
 * Bands are interval-based rather than streak-based: an item you can
 * still recall after three weeks is genuinely known, however many times
 * you have seen it.
 */
export function mastery(state: ItemState): Mastery {
  if (state.reps === 0 && state.lastReviewed === null) return "new";
  if (state.intervalDays >= 21) return "mastered";
  if (state.intervalDays >= 7) return "familiar";
  return "learning";
}

export const MASTERY_LABEL: Record<Mastery, string> = {
  new: "Not started",
  learning: "Learning",
  familiar: "Familiar",
  mastered: "Mastered",
};

/** Human-readable "next review" text for the UI. */
export function describeNext(state: ItemState, now: number): string {
  if (state.due <= now) return "due now";
  const days = Math.round((state.due - now) / DAY_MS);
  if (days < 1) return "later today";
  if (days === 1) return "tomorrow";
  if (days < 30) return `in ${days} days`;
  const months = Math.round(days / 30);
  return months === 1 ? "in a month" : `in ${months} months`;
}
