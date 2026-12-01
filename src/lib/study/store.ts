import { type Grade, type ItemState, newItemState, review } from "@/lib/study/scheduler";

/**
 * Persistent study progress.
 *
 * Same shape as `@/lib/level-store`: an external store read through
 * `useSyncExternalStore`, so progress survives reloads, stays in step
 * between open tabs, and never touches `localStorage` during server
 * render.
 *
 * Everything is local to the browser. There is no account and no sync —
 * which is a real limitation (progress does not follow a student to the
 * college computer) but keeps the app backend-free and means no student
 * revision data leaves their device.
 */

const STORAGE_KEY = "medrig:study";
const SCHEMA_VERSION = 1;

export interface StudyData {
  version: number;
  /** Review state per item id, e.g. `structure:heart`, `quiz:q-lp-level`. */
  items: Record<string, ItemState>;
  /** Reviews completed per local calendar day, keyed `YYYY-MM-DD`. */
  history: Record<string, number>;
}

/** Stable empty value; used on the server and when storage is unreadable. */
const EMPTY: StudyData = Object.freeze({
  version: SCHEMA_VERSION,
  items: Object.freeze({}) as Record<string, ItemState>,
  history: Object.freeze({}) as Record<string, number>,
});

let cached: StudyData | null = null;
const listeners = new Set<() => void>();

/** Local calendar day, not UTC — a student's "today" is their own. */
export function dayKey(at: number): string {
  const d = new Date(at);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

function isItemState(value: unknown): value is ItemState {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.ease === "number" &&
    typeof v.intervalDays === "number" &&
    typeof v.due === "number" &&
    typeof v.reps === "number" &&
    typeof v.lapses === "number" &&
    (typeof v.lastReviewed === "number" || v.lastReviewed === null)
  );
}

/**
 * Read and validate stored progress.
 *
 * Stored data is parsed defensively: it may have been written by an
 * older build, hand-edited, or corrupted. Anything that does not
 * validate is dropped rather than trusted — losing one malformed item
 * is better than crashing a revision session.
 */
function readStorage(): StudyData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;

    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return EMPTY;
    const obj = parsed as Partial<StudyData>;
    if (obj.version !== SCHEMA_VERSION) return EMPTY;

    const items: Record<string, ItemState> = {};
    for (const [id, state] of Object.entries(obj.items ?? {})) {
      if (isItemState(state)) items[id] = state;
    }

    const history: Record<string, number> = {};
    for (const [day, count] of Object.entries(obj.history ?? {})) {
      if (typeof count === "number" && Number.isFinite(count)) history[day] = count;
    }

    return { version: SCHEMA_VERSION, items, history };
  } catch {
    // Unparseable JSON, blocked storage, private browsing. Start clean.
    return EMPTY;
  }
}

function write(next: StudyData): void {
  cached = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Still applies for this session, just will not be remembered.
  }
  for (const listener of listeners) listener();
}

export function getSnapshot(): StudyData {
  cached ??= readStorage();
  return cached;
}

export function getServerSnapshot(): StudyData {
  return EMPTY;
}

export function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);

  const onStorage = (event: StorageEvent) => {
    if (event.key !== null && event.key !== STORAGE_KEY) return;
    cached = readStorage();
    for (const listener of listeners) listener();
  };
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function getItemState(data: StudyData, id: string, now: number): ItemState {
  return data.items[id] ?? newItemState(now);
}

/**
 * Grade an item and persist the result.
 *
 * Reads the clock itself rather than taking it from a React render —
 * calling `Date.now()` during render is impure and the React Compiler
 * rejects it. `now` stays injectable so the scheduling stays testable.
 */
export function recordReview(
  id: string,
  grade: Grade,
  now: number = Date.now(),
): number {
  const data = getSnapshot();
  const next = review(getItemState(data, id, now), grade, now);
  const key = dayKey(now);
  write({
    version: SCHEMA_VERSION,
    items: { ...data.items, [id]: next },
    history: { ...data.history, [key]: (data.history[key] ?? 0) + 1 },
  });
  // Returned so callers can advance their own notion of "now" without
  // reading the clock a second time (and, in React, without reading it
  // during render at all).
  return now;
}

/** Wipe all progress. The UI confirms before calling this. */
export function resetProgress(): void {
  write({ version: SCHEMA_VERSION, items: {}, history: {} });
}

/**
 * Consecutive days with at least one review, counting back from today.
 *
 * A streak that breaks the moment you miss a day before you have
 * studied is discouraging, so today not being studied yet does not end
 * the streak — it only stops extending it.
 */
export function currentStreak(data: StudyData, now: number): number {
  let streak = 0;
  let cursor = now;
  if (!data.history[dayKey(cursor)]) cursor -= 86_400_000;
  while (data.history[dayKey(cursor)]) {
    streak += 1;
    cursor -= 86_400_000;
  }
  return streak;
}
