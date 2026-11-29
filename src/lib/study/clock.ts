/**
 * The current time, as an external store.
 *
 * Reading `Date.now()` during render is rejected twice over in this
 * stack: the React Compiler treats it as an impure call, and Next.js
 * Cache Components refuses to bake a timestamp into a prerendered
 * Client Component. Both are right — a build-time clock would ship
 * stale "due today" counts to every visitor.
 *
 * Modelling the clock as an external store fixes it properly rather
 * than suppressing the warning. During prerender React calls
 * `getServerNow()`, which never touches the clock; after hydration it
 * calls `getNow()` and the real time appears. The value then only moves
 * when something happens that could change it — a card graded, a
 * session started — which is exactly when due counts need recomputing,
 * and avoids re-rendering the page every second to change nothing.
 */

let cached = 0;
const listeners = new Set<() => void>();

/**
 * Snapshot of "now".
 *
 * Must stay referentially stable between renders, so the clock is
 * sampled once and then held until something explicitly advances it.
 */
export function getNow(): number {
  if (cached === 0) cached = Date.now();
  return cached;
}

/** Prerender and hydration see a fixed value, never a build timestamp. */
export function getServerNow(): number {
  return 0;
}

export function subscribeClock(onChange: () => void): () => void {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

/** Re-sample the clock and notify subscribers. Returns the new value. */
export function advanceClock(at: number = Date.now()): number {
  cached = at;
  for (const listener of listeners) listener();
  return cached;
}
