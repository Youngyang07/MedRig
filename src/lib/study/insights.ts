import { getEntry } from "@/lib/content";
import { QUIZ_QUESTIONS } from "@/lib/content/quiz";
import type { LearningLevel } from "@/lib/content-types";
import { DAY_MS, isDue, mastery, type Mastery } from "@/lib/study/scheduler";
import { cardPool } from "@/lib/study/session";
import { dayKey, getItemState, type StudyData } from "@/lib/study/store";

/** Questions by id. Built once; the bank is static. */
const QUESTION_BY_ID = new Map(QUIZ_QUESTIONS.map((q) => [q.id, q]));

/**
 * Derived views over stored progress, for the dashboard.
 *
 * The store already records everything these need — a review count per
 * calendar day, and a due date and review history per item — but the
 * dashboard was only reading the totals. Nothing here adds state or
 * invents numbers; each function is a pure projection of `StudyData`.
 *
 * Every function takes `now` and returns an empty result when it is 0.
 * That is the clock's prerender value (see `@/lib/study/clock`), so
 * bucketing against it would place every day in 1970. Returning empty
 * lets the components render their real frame with no data until
 * hydration, instead of flashing wrong dates.
 */

export interface DayCount {
  /** `YYYY-MM-DD`, local calendar day. */
  key: string;
  /** Midday of that day, epoch ms — stable for formatting. */
  at: number;
  count: number;
}

/**
 * Reviews completed on each of the last `days` calendar days, oldest
 * first and including the days with none, so the shape of a revision
 * week is visible rather than implied by gaps.
 */
export function reviewHistory(
  data: StudyData,
  now: number,
  days = 14,
): DayCount[] {
  if (now === 0) return [];
  const out: DayCount[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const at = now - i * DAY_MS;
    const key = dayKey(at);
    out.push({ key, at, count: data.history[key] ?? 0 });
  }
  return out;
}

export interface ForecastDay {
  /** 0 is later today, 1 tomorrow, and so on. */
  offset: number;
  at: number;
  count: number;
}

export interface StudyInsights {
  /** Items per mastery band across the scope. */
  spread: Record<Mastery, number>;
  total: number;
  /** Seen items already past their due date. */
  overdue: number;
  /** Items never reviewed — available, but not yet owed. */
  unseen: number;
  /** Seen items falling due over the coming days. */
  forecast: ForecastDay[];
}

const EMPTY_INSIGHTS: StudyInsights = {
  spread: { new: 0, learning: 0, familiar: 0, mastered: 0 },
  total: 0,
  overdue: 0,
  unseen: 0,
  forecast: [],
};

/**
 * Mastery spread and the revision load ahead, in one pass over the
 * card pool.
 *
 * The forecast counts only items that have been seen. An unreviewed
 * item is due the moment it is created, so counting those would put
 * the whole unseen catalogue on today's bar and drown the signal the
 * forecast exists to give: how much *revision* is coming. They are
 * reported separately as `unseen`.
 */
export function studyInsights(
  data: StudyData,
  level: LearningLevel,
  now: number,
  forecastDays = 7,
): StudyInsights {
  if (now === 0) return EMPTY_INSIGHTS;

  const spread: Record<Mastery, number> = {
    new: 0,
    learning: 0,
    familiar: 0,
    mastered: 0,
  };
  const buckets = new Array<number>(forecastDays).fill(0);
  let overdue = 0;
  let unseen = 0;

  const startOfToday = new Date(now).setHours(0, 0, 0, 0);

  for (const card of cardPool({ level })) {
    const state = getItemState(data, card.id, now);
    spread[mastery(state)] += 1;

    if (state.lastReviewed === null) {
      unseen += 1;
      continue;
    }
    if (isDue(state, now)) {
      overdue += 1;
      continue;
    }
    // Whole days between today and the due date, so "tomorrow" means
    // the next calendar day rather than 24 hours from this instant.
    const offset = Math.floor(
      (new Date(state.due).setHours(0, 0, 0, 0) - startOfToday) / DAY_MS,
    );
    if (offset >= 0 && offset < forecastDays) buckets[offset] += 1;
  }

  return {
    spread,
    total: cardPool({ level }).length,
    overdue,
    unseen,
    forecast: buckets.map((count, offset) => ({
      offset,
      at: startOfToday + offset * DAY_MS,
      count,
    })),
  };
}

export interface ReviewedItem {
  id: string;
  name: string;
  kind: "recall" | "quiz";
  at: number;
  band: Mastery;
}

/**
 * The items reviewed most recently, newest first.
 *
 * Ids carry their kind as a prefix (`structure:`/`quiz:`), which is how
 * a stored id is resolved back to something nameable. An id that no
 * longer matches any content — material removed since it was studied —
 * is skipped rather than shown as a blank row.
 */
export function recentlyReviewed(
  data: StudyData,
  now: number,
  limit = 5,
): ReviewedItem[] {
  if (now === 0) return [];

  return Object.entries(data.items)
    .filter(([, state]) => state.lastReviewed !== null)
    .sort((a, b) => (b[1].lastReviewed ?? 0) - (a[1].lastReviewed ?? 0))
    .reduce<ReviewedItem[]>((out, [id, state]) => {
      if (out.length >= limit) return out;

      if (id.startsWith("structure:")) {
        const entry = getEntry(id.slice("structure:".length));
        if (entry) {
          out.push({
            id,
            name: entry.name,
            kind: "recall",
            at: state.lastReviewed as number,
            band: mastery(state),
          });
        }
      } else if (id.startsWith("quiz:")) {
        const question = QUESTION_BY_ID.get(id.slice("quiz:".length));
        if (question) {
          out.push({
            id,
            name: question.prompt,
            kind: "quiz",
            at: state.lastReviewed as number,
            band: mastery(state),
          });
        }
      }
      return out;
    }, []);
}

/** Longest run of consecutive studied days in the given history. */
export function bestRun(history: DayCount[]): number {
  let best = 0;
  let run = 0;
  for (const day of history) {
    run = day.count > 0 ? run + 1 : 0;
    if (run > best) best = run;
  }
  return best;
}
