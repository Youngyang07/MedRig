/**
 * Surface and link classes shared by the dashboard sections.
 *
 * Lifted out of `Dashboard.tsx` so the panels added beside it use the
 * same card and link treatment rather than a second, drifting copy.
 */
export const panel =
  "rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900";

export const link =
  "font-semibold text-teal-700 underline-offset-4 hover:underline dark:text-teal-300";

/** Secondary text, matching the rest of the dashboard. */
export const muted = "text-slate-600 dark:text-slate-400";
