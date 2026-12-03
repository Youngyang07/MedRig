"use client";

import { BANDS } from "@/components/ui/dashboard/bands";
import { muted, panel } from "@/components/ui/dashboard/styles";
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
 * The last few items graded — a way back into the material you were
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
    <article className={`${panel} p-4`}>
      <h3 className="font-display text-2xl">Last reviewed</h3>
      <ul className="mt-2 divide-y divide-slate-200 dark:divide-slate-700">
        {items.map((item) => {
          const band = BAND_BY_ID.get(item.band);
          return (
            <li key={item.id} className="flex items-baseline gap-3 py-2.5">
              <span
                aria-hidden
                className="h-2 w-2 shrink-0 translate-y-[-1px] rounded-full"
                style={{ backgroundColor: band?.color ?? "var(--rule)" }}
              />
              <span className="min-w-0 flex-1 truncate text-sm">{item.name}</span>
              <span className={`shrink-0 text-xs ${muted}`}>{band?.label}</span>
              <span className={`w-[5.5rem] shrink-0 text-right text-xs tabular-nums ${muted}`}>
                {since(item.at, now)}
              </span>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
