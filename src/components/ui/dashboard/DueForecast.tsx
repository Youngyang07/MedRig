"use client";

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
    d.offset === 0 ? "Today" : new Date(d.at).toLocaleDateString(undefined, {
      weekday: "short",
      day: "numeric",
      month: "short",
    });

  return (
    <section>
      <h2 className="font-display text-[15px]" style={{ color: "var(--muted)" }}>
        Coming up
      </h2>

      {forecast.length === 0 || (scheduled === 0 && overdue === 0) ? (
        <p className="mt-3 text-[14px]" style={{ color: "var(--muted)" }}>
          Nothing is scheduled yet.{" "}
          {unseen > 0 && (
            <>
              <span className="tabular-nums" style={{ color: "var(--ink)" }}>
                {unseen}
              </span>{" "}
              {unseen === 1 ? "card is" : "cards are"} waiting to be seen for the
              first time — grade a few and they start coming back on a schedule.
            </>
          )}
        </p>
      ) : (
        <>
          <p className="mt-1 text-[13px]" style={{ color: "var(--muted)" }}>
            <span className="tabular-nums" style={{ color: "var(--ink)" }}>
              {overdue}
            </span>{" "}
            overdue ·{" "}
            <span className="tabular-nums" style={{ color: "var(--ink)" }}>
              {unseen}
            </span>{" "}
            not started
          </p>

          <ul className="mt-3 flex h-[86px] items-end gap-[3px]" aria-hidden="true">
            {forecast.map((d) => (
              <li key={d.offset} className="group relative flex h-full flex-1 items-end">
                <span
                  className="pointer-events-none absolute inset-x-0 -top-1 hidden justify-center text-[11px] tabular-nums group-hover:flex"
                  style={{ color: "var(--ink)" }}
                >
                  {d.count}
                </span>
                <span
                  className="block w-full rounded-t-[4px]"
                  style={{
                    height: d.count === 0 ? "2px" : `${(d.count / peak) * 100}%`,
                    backgroundColor: d.count === 0 ? "var(--rule)" : "var(--accent)",
                    opacity: d.count === 0 ? 1 : d.offset === 0 ? 1 : 0.6,
                    maxWidth: "24px",
                    marginInline: "auto",
                  }}
                />
              </li>
            ))}
          </ul>

          <ul className="mt-1.5 flex gap-[3px]" aria-hidden="true">
            {forecast.map((d) => (
              <li
                key={d.offset}
                className="flex-1 text-center text-[10px]"
                style={{ color: d.offset === 0 ? "var(--ink)" : "var(--muted)" }}
              >
                {d.offset === 0 ? "Now" : DAY_INITIAL[new Date(d.at).getDay()]}
              </li>
            ))}
          </ul>

          <p className="sr-only">
            Cards falling due: {forecast.map((d) => `${label(d)}, ${d.count}`).join("; ")}.
            {overdue > 0 && ` ${overdue} already overdue.`}
          </p>
        </>
      )}
    </section>
  );
}
