"use client";

import { BANDS } from "@/components/ui/dashboard/bands";
import type { ReviewedItem } from "@/lib/study/insights";

/** "2 hours ago", in whole units, from the dashboard's sampled clock. */
function since(at: number, now: number): string {
  const mins = Math.max(0, Math.round((now - at) / 60_000));
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  const days = Math.round(hours / 24);
  return `${days} ${days === 1 ? "day" : "days"} ago`;
}

const BAND_BY_ID = new Map(BANDS.map((b) => [b.id, b]));

/**
 * The last few things graded — a way back into the material you were
 * working on, which the dashboard otherwise forgets the moment a
 * session ends.
 */
export function RecentList({
  items,
  now,
}: {
  items: ReviewedItem[];
  now: number;
}) {
  if (items.length === 0) return null;

  return (
    <section>
      <h2 className="font-display mb-1 text-[15px]" style={{ color: "var(--muted)" }}>
        Last reviewed
      </h2>
      <ul>
        {items.map((item) => {
          const band = BAND_BY_ID.get(item.band);
          return (
            <li
              key={item.id}
              className="flex items-baseline gap-3 border-b py-2.5 last:border-0"
              style={{ borderColor: "var(--rule)" }}
            >
              <span
                aria-hidden
                className="h-2 w-2 shrink-0 translate-y-[-1px] rounded-full"
                style={{ backgroundColor: band?.color ?? "var(--rule)" }}
              />
              <span className="min-w-0 flex-1 truncate text-[14px]" style={{ color: "var(--ink)" }}>
                {item.name}
              </span>
              <span className="shrink-0 text-[12px]" style={{ color: "var(--muted)" }}>
                {band?.label}
              </span>
              <span
                className="w-[5.5rem] shrink-0 text-right text-[12px] tabular-nums"
                style={{ color: "var(--muted)" }}
              >
                {since(item.at, now)}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
