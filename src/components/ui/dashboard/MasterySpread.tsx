"use client";

import { useState } from "react";

import type { Mastery } from "@/lib/study/scheduler";
import { BANDS } from "@/components/ui/dashboard/bands";

/**
 * How the whole catalogue splits across the mastery bands.
 *
 * One whole divided into parts, so it is a thin segmented bar: no
 * baseline, no axis, fully rounded ends, and no text inside — the
 * legend beneath carries every name and number, which keeps the bar
 * readable when a band is only a sliver.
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
    <section>
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-[15px]" style={{ color: "var(--muted)" }}>
          Where you stand
        </h2>
        <button
          type="button"
          onClick={() => setAsTable((v) => !v)}
          aria-pressed={asTable}
          className="text-[12px] underline-offset-2 hover:underline"
          style={{ color: "var(--muted)" }}
        >
          {asTable ? "Bar" : "Table"}
        </button>
      </div>

      {asTable ? (
        <table className="mt-3 w-full text-left text-[13px] tabular-nums">
          <caption className="sr-only">Items in each mastery band</caption>
          <thead>
            <tr className="border-b" style={{ borderColor: "var(--rule)" }}>
              <th scope="col" className="py-1.5 font-normal" style={{ color: "var(--muted)" }}>
                Band
              </th>
              <th scope="col" className="py-1.5 text-right font-normal" style={{ color: "var(--muted)" }}>
                Items
              </th>
              <th scope="col" className="py-1.5 text-right font-normal" style={{ color: "var(--muted)" }}>
                Share
              </th>
            </tr>
          </thead>
          <tbody>
            {BANDS.map((band) => (
              <tr key={band.id} className="border-b last:border-0" style={{ borderColor: "var(--rule)" }}>
                <th scope="row" className="py-1.5 font-normal" style={{ color: "var(--ink)" }}>
                  {band.label}
                </th>
                <td className="py-1.5 text-right" style={{ color: "var(--ink)" }}>
                  {spread[band.id]}
                </td>
                <td className="py-1.5 text-right" style={{ color: "var(--muted)" }}>
                  {Math.round(pct(spread[band.id]))}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <>
          <div
            className="mt-3 flex h-2 w-full overflow-hidden rounded-full"
            style={{ backgroundColor: "var(--rule)" }}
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

          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
            {BANDS.map((band) => (
              <li key={band.id} className="flex items-baseline gap-1.5 text-[13px]">
                <span
                  aria-hidden
                  className="h-2 w-2 translate-y-[-1px] rounded-full"
                  style={{ backgroundColor: band.color }}
                />
                <span style={{ color: "var(--muted)" }}>{band.label}</span>
                <span className="tabular-nums" style={{ color: "var(--ink)" }}>
                  {spread[band.id]}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
