"use client";

import { useState } from "react";

import { BANDS } from "@/components/ui/dashboard/bands";
import { muted, panel } from "@/components/ui/dashboard/styles";
import type { Mastery } from "@/lib/study/scheduler";

/**
 * How the whole catalogue splits across the mastery bands.
 *
 * One whole divided into parts, so it is a thin segmented bar: no
 * baseline, no axis, and no text inside — the legend beneath carries
 * every name and number, which keeps the bar readable when a band is
 * only a sliver.
 */
export function MasterySpread({
  spread,
  total,
}: {
  spread: Record<Mastery, number>;
  total: number;
}) {
  const [asTable, setAsTable] = useState(false);
  const pct = (n: number) => (total === 0 ? 0 : (n / total) * 100);

  return (
    <article className={`${panel} p-4`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-2xl">Where you stand</h3>
        <button
          type="button"
          onClick={() => setAsTable((v) => !v)}
          aria-pressed={asTable}
          className={`text-sm ${muted} underline-offset-4 hover:underline`}
        >
          {asTable ? "Bar" : "Table"}
        </button>
      </div>

      {asTable ? (
        <table className="mt-3 w-full text-left text-sm tabular-nums">
          <caption className="sr-only">Items in each mastery band</caption>
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700">
              <th scope="col" className={`py-1.5 font-medium ${muted}`}>Band</th>
              <th scope="col" className={`py-1.5 text-right font-medium ${muted}`}>Items</th>
              <th scope="col" className={`py-1.5 text-right font-medium ${muted}`}>Share</th>
            </tr>
          </thead>
          <tbody>
            {BANDS.map((band) => (
              <tr
                key={band.id}
                className="border-b border-slate-200 last:border-0 dark:border-slate-700"
              >
                <th scope="row" className="py-1.5 font-normal">{band.label}</th>
                <td className="py-1.5 text-right">{spread[band.id]}</td>
                <td className={`py-1.5 text-right ${muted}`}>
                  {Math.round(pct(spread[band.id]))}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <>
          <div
            className="mt-3 flex h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"
            role="img"
            aria-label={BANDS.map(
              (b) => `${b.label}: ${spread[b.id]} of ${total}`,
            ).join(", ")}
          >
            {BANDS.map((band) => (
              <span
                key={band.id}
                className="block h-full"
                style={{
                  width: `${pct(spread[band.id])}%`,
                  backgroundColor: band.color,
                }}
              />
            ))}
          </div>

          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
            {BANDS.map((band) => (
              <li key={band.id} className="flex items-baseline gap-1.5">
                <span
                  aria-hidden
                  className="h-2 w-2 translate-y-[-1px] rounded-full"
                  style={{ backgroundColor: band.color }}
                />
                <span className={muted}>{band.label}</span>
                <span className="font-semibold tabular-nums">{spread[band.id]}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
}
