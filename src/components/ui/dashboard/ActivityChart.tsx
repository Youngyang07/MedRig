"use client";

import { useState } from "react";

import { muted, panel } from "@/components/ui/dashboard/styles";
import type { DayCount } from "@/lib/study/insights";

/**
 * Reviews completed per day over the last fortnight.
 *
 * The store has kept this count since the first review; it just had
 * nowhere to show. One series, so no legend — the heading says what is
 * plotted — and the columns are laid out with flexbox rather than a
 * measured SVG, which keeps the chart responsive with no resize
 * observer and no width to get wrong on a phone.
 */

const DAY_INITIAL = ["S", "M", "T", "W", "T", "F", "S"];

const longDay = (at: number) =>
  new Date(at).toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

export function ActivityChart({ history }: { history: DayCount[] }) {
  const [asTable, setAsTable] = useState(false);

  const total = history.reduce((n, d) => n + d.count, 0);
  const peak = Math.max(1, ...history.map((d) => d.count));
  const peakKey = history.find((d) => d.count === peak && peak > 0)?.key;

  return (
    <article className={`${panel} p-4`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-2xl">Last 14 days</h3>
        {total > 0 && (
          <button
            type="button"
            onClick={() => setAsTable((v) => !v)}
            aria-pressed={asTable}
            className={`text-sm ${muted} underline-offset-4 hover:underline`}
          >
            {asTable ? "Chart" : "Table"}
          </button>
        )}
      </div>

      {total === 0 ? (
        <p className={`mt-2 text-sm ${muted}`}>
          Your revision history appears here once you have graded a card.
        </p>
      ) : asTable ? (
        <table className="mt-3 w-full text-left text-sm tabular-nums">
          <caption className="sr-only">
            Cards reviewed on each of the last 14 days
          </caption>
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700">
              <th scope="col" className={`py-1.5 font-medium ${muted}`}>Day</th>
              <th scope="col" className={`py-1.5 text-right font-medium ${muted}`}>
                Reviews
              </th>
            </tr>
          </thead>
          <tbody>
            {[...history].reverse().map((d) => (
              <tr
                key={d.key}
                className="border-b border-slate-200 last:border-0 dark:border-slate-700"
              >
                <th scope="row" className="py-1.5 font-normal">{longDay(d.at)}</th>
                <td className="py-1.5 text-right">{d.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <>
          <p className={`mt-1 text-sm ${muted}`}>
            <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {total}
            </span>{" "}
            {total === 1 ? "review" : "reviews"} · best day{" "}
            <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {peak}
            </span>
          </p>

          <ul className="mt-3 flex h-[84px] items-end gap-[3px]" aria-hidden="true">
            {history.map((d) => (
              <li key={d.key} className="group relative flex h-full flex-1 items-end">
                <span className="pointer-events-none absolute inset-x-0 -top-1 hidden justify-center text-[11px] font-semibold tabular-nums group-hover:flex">
                  {d.count}
                </span>
                <span
                  className="mx-auto block w-full max-w-[24px] rounded-t"
                  style={{
                    height: d.count === 0 ? "2px" : `${(d.count / peak) * 100}%`,
                    backgroundColor:
                      d.count === 0 ? "var(--rule)" : "var(--accent)",
                    opacity: d.count === 0 ? 1 : d.key === peakKey ? 1 : 0.75,
                  }}
                />
              </li>
            ))}
          </ul>

          <ul className="mt-1.5 flex gap-[3px]" aria-hidden="true">
            {history.map((d, i) => (
              <li
                key={d.key}
                className={`flex-1 text-center text-[10px] ${
                  i === history.length - 1 ? "font-semibold" : muted
                }`}
              >
                {DAY_INITIAL[new Date(d.at).getDay()]}
              </li>
            ))}
          </ul>

          {/* The chart is decorative to a screen reader; this is the data. */}
          <p className="sr-only">
            Reviews per day over the last fortnight:{" "}
            {history.map((d) => `${longDay(d.at)}, ${d.count}`).join("; ")}.
          </p>
        </>
      )}
    </article>
  );
}
