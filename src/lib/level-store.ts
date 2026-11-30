import { LEARNING_LEVELS, type LearningLevel } from "@/lib/content-types";

/**
 * Tiny external store for the learner's study level.
 *
 * Backed by `localStorage` and read through `useSyncExternalStore`, which
 * is the right shape for this: the value lives outside React, it must not
 * be read during server render, and a change in one tab should be
 * reflected in the others. Reading it in an effect and calling `setState`
 * would work too, but it causes a cascading render on every mount and
 * never syncs across tabs.
 */

const STORAGE_KEY = "medrig:level";
const DEFAULT_LEVEL: LearningLevel = "school";

let cached: LearningLevel | null = null;
const listeners = new Set<() => void>();

function isLevel(value: unknown): value is LearningLevel {
  return typeof value === "string" && (LEARNING_LEVELS as readonly string[]).includes(value);
}

function readStorage(): LearningLevel {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isLevel(stored) ? stored : DEFAULT_LEVEL;
  } catch {
    // Private browsing, blocked site data, or a sandboxed iframe. The
    // default level is perfectly usable; it just will not be remembered.
    return DEFAULT_LEVEL;
  }
}

/**
 * `useSyncExternalStore` compares snapshots by identity and re-reads on
 * every render, so this must return a cached value rather than touching
 * `localStorage` each time — otherwise React would loop.
 */
export function getSnapshot(): LearningLevel {
  cached ??= readStorage();
  return cached;
}

/** The server has no storage, so it always renders the default level. */
export function getServerSnapshot(): LearningLevel {
  return DEFAULT_LEVEL;
}

export function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);

  // Another tab changing the level fires `storage` here.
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

export function setStoredLevel(next: LearningLevel): void {
  cached = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Still applies for this session, just not the next one.
  }
  for (const listener of listeners) listener();
}
