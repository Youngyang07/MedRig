"use client";

import { muted, panel } from "@/components/ui/dashboard/styles";
import type { ForecastDay } from "@/lib/study/insights";

/**
 * Revision falling due over the coming week.
 *
 * Only items already seen are counted — an unreviewed card is due the
 * instant it exists, so including those would pile the entire unread
 * catalogue onto today and say nothing about the week. Unseen material
 * is reported beside the chart as its own figure.
 */

const DAY_INITIAL = ["S", "M", "T", "W", "T", "F", "S"];

export function DueForecast({
  forecast,
  overdue,
  unseen,
}: {
  forecast: ForecastDay[];
  overdue: number;
  unseen: number;
}) {
  const scheduled = forecast.reduce((n, d) => n + d.count, 0);
  const peak = Math.max(1, ...forecast.map((d) => d.count));

  const label = (d: ForecastDay) =>
    d.offset === 0
      ? "Today"
      : new Date(d.at).toLocaleDateString(undefined, {
          weekday: "short",
          day: "numeric",
          month: "short",
        });

  return (
    <article className={`${panel} p-4`}>
      <h3 className="font-display text-2xl">Coming up</h3>

      {scheduled === 0 && overdue === 0 ? (
        <p className={`mt-2 text-sm ${muted}`}>
          Nothing is scheduled yet.{" "}
          {unseen > 0 && (
            <>
              <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {unseen}
              </span>{" "}
              {unseen === 1 ? "card is" : "cards are"} waiting to be seen for the
              first time — grade a few and they start coming back on a schedule.
            </>
          )}
        </p>
      ) : (
        <>
          <p className={`mt-1 text-sm ${muted}`}>
            <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {overdue}
            </span>{" "}
            overdue ·{" "}
            <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {unseen}
            </span>{" "}
            not started
          </p>

          <ul className="mt-3 flex h-[84px] items-end gap-[3px]" aria-hidden="true">
            {forecast.map((d) => (
              <li key={d.offset} className="group relative flex h-full flex-1 items-end">
                <span className="pointer-events-none absolute inset-x-0 -top-1 hidden justify-center text-[11px] font-semibold tabular-nums group-hover:flex">
                  {d.count}
                </span>
                <span
                  className="mx-auto block w-full max-w-[24px] rounded-t"
                  style={{
                    height: d.count === 0 ? "2px" : `${(d.count / peak) * 100}%`,
                    backgroundColor: d.count === 0 ? "var(--rule)" : "var(--accent)",
                    opacity: d.count === 0 ? 1 : d.offset === 0 ? 1 : 0.6,
                  }}
                />
              </li>
            ))}
          </ul>

          <ul className="mt-1.5 flex gap-[3px]" aria-hidden="true">
            {forecast.map((d) => (
              <li
                key={d.offset}
                className={`flex-1 text-center text-[10px] ${
                  d.offset === 0 ? "font-semibold" : muted
                }`}
              >
                {d.offset === 0 ? "Now" : DAY_INITIAL[new Date(d.at).getDay()]}
              </li>
            ))}
          </ul>

          <p className="sr-only">
            Cards falling due:{" "}
            {forecast.map((d) => `${label(d)}, ${d.count}`).join("; ")}.
            {overdue > 0 && ` ${overdue} already overdue.`}
          </p>
        </>
      )}
    </article>
  );
}
