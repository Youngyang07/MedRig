"use client";

import { useState } from "react";

import type { DayCount } from "@/lib/study/insights";

/**
 * Reviews completed per day over the last fortnight.
 *
 * The store has kept this count since the first review; it just had
 * nowhere to show. One series, so no legend — the heading says what is
 * plotted — and the columns are laid out with flexbox rather than a
 * measured SVG, which keeps the chart responsive with no resize
 * observer and no width to get wrong on a phone.
 *
 * A table view sits behind a toggle so every number is reachable
 * without hovering, which is also the accessible path.
 */

const DAY_INITIAL = ["S", "M", "T", "W", "T", "F", "S"];

function weekday(at: number): string {
  return DAY_INITIAL[new Date(at).getDay()];
}

function longDay(at: number): string {
  return new Date(at).toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export function ActivityChart({ history }: { history: DayCount[] }) {
  const [asTable, setAsTable] = useState(false);

  const total = history.reduce((n, d) => n + d.count, 0);
  const peak = Math.max(1, ...history.map((d) => d.count));
  const peakKey = history.find((d) => d.count === peak && peak > 0)?.key;

  return (
    <section>
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-[15px]" style={{ color: "var(--muted)" }}>
          Last 14 days
        </h2>
        {history.length > 0 && (
          <button
            type="button"
            onClick={() => setAsTable((v) => !v)}
            aria-pressed={asTable}
            className="text-[12px] underline-offset-2 hover:underline"
            style={{ color: "var(--muted)" }}
          >
            {asTable ? "Chart" : "Table"}
          </button>
        )}
      </div>

      {history.length === 0 || total === 0 ? (
        <p className="mt-3 text-[14px]" style={{ color: "var(--muted)" }}>
          Your revision history appears here once you have graded a card.
        </p>
      ) : asTable ? (
        <table className="mt-3 w-full text-left text-[13px] tabular-nums">
          <caption className="sr-only">Cards reviewed on each of the last 14 days</caption>
          <thead>
            <tr className="border-b" style={{ borderColor: "var(--rule)" }}>
              <th scope="col" className="py-1.5 font-normal" style={{ color: "var(--muted)" }}>
                Day
              </th>
              <th
                scope="col"
                className="py-1.5 text-right font-normal"
                style={{ color: "var(--muted)" }}
              >
                Reviews
              </th>
            </tr>
          </thead>
          <tbody>
            {[...history].reverse().map((d) => (
              <tr key={d.key} className="border-b last:border-0" style={{ borderColor: "var(--rule)" }}>
                <th scope="row" className="py-1.5 font-normal" style={{ color: "var(--ink)" }}>
                  {longDay(d.at)}
                </th>
                <td className="py-1.5 text-right" style={{ color: "var(--ink)" }}>
                  {d.count}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <>
          <p className="mt-1 text-[13px]" style={{ color: "var(--muted)" }}>
            <span className="tabular-nums" style={{ color: "var(--ink)" }}>
              {total}
            </span>{" "}
            {total === 1 ? "review" : "reviews"} · best day{" "}
            <span className="tabular-nums" style={{ color: "var(--ink)" }}>
              {peakKey ? peak : 0}
            </span>
          </p>

          <ul className="mt-3 flex h-[86px] items-end gap-[3px]" aria-hidden="true">
            {history.map((d) => (
              <li key={d.key} className="group relative flex h-full flex-1 items-end">
                {/* Value appears on hover; the table view and the
                    per-column label below carry it otherwise. */}
                <span
                  className="pointer-events-none absolute inset-x-0 -top-1 hidden justify-center text-[11px] tabular-nums group-hover:flex"
                  style={{ color: "var(--ink)" }}
                >
                  {d.count}
                </span>
                <span
                  className="block w-full rounded-t-[4px] transition-[height]"
                  style={{
                    height: d.count === 0 ? "2px" : `${(d.count / peak) * 100}%`,
                    backgroundColor:
                      d.count === 0 ? "var(--rule)" : "var(--accent)",
                    opacity: d.count === 0 ? 1 : d.key === peakKey ? 1 : 0.78,
                    maxWidth: "24px",
                    marginInline: "auto",
                  }}
                />
              </li>
            ))}
          </ul>

          <ul className="mt-1.5 flex gap-[3px]" aria-hidden="true">
            {history.map((d, i) => (
              <li
                key={d.key}
                className="flex-1 text-center text-[10px]"
                style={{
                  color: i === history.length - 1 ? "var(--ink)" : "var(--muted)",
                }}
              >
                {weekday(d.at)}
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
    </section>
  );
}
