"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

import { LevelSwitcher, useLevel } from "@/components/ui/useLevel";
import { SUBJECTS } from "@/lib/content";
import { atLevel } from "@/lib/content-types";
import { getNow, getServerNow, subscribeClock } from "@/lib/study/clock";
import { subjectProgress } from "@/lib/study/session";
import {
  currentStreak,
  dayKey,
  getServerSnapshot,
  getSnapshot,
  subscribe,
} from "@/lib/study/store";

/** Tools that serve every area, rather than belonging to one. */
const SHARED_TOOLS = [
  {
    href: "/study",
    name: "Study room",
    detail: "Spaced-repetition revision across every area you study.",
  },
  {
    href: "/quiz",
    name: "Quiz",
    detail: "Self-test with an explanation on every answer.",
  },
  {
    href: "/explore",
    name: "3D body",
    detail: "Rotate the model and click any structure. Anatomy only.",
  },
  {
    href: "/physiology",
    name: "Physiology modules",
    detail: "Step through a process with the model following along.",
  },
] as const;

/**
 * The unified learning dashboard.
 *
 * One surface for every area — the four disciplines and the two
 * programmes — plus the tools that cut across them. Progress comes from
 * the same study store the Study room writes to, so the numbers here
 * and there can never disagree.
 */
export function Dashboard() {
  const { level } = useLevel();
  const data = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const now = useSyncExternalStore(subscribeClock, getNow, getServerNow);

  const progress = subjectProgress(data, level, now);
  const byId = new Map(progress.map((p) => [p.id, p]));
  const totalDue = progress.reduce((n, p) => n + p.due, 0);
  const streak = currentStreak(data, now);
  const today = data.history[dayKey(now)] ?? 0;

  return (
    <div className="space-y-8">
      {/* ------------------------------------------------------- at a glance */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex gap-8">
          <div>
            <p className="text-3xl font-bold tabular-nums text-slate-900 dark:text-white">
              {totalDue}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {totalDue === 1 ? "card due" : "cards due"}
            </p>
          </div>
          <div>
            <p className="text-3xl font-bold tabular-nums text-slate-900 dark:text-white">
              {today}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">done today</p>
          </div>
          <div>
            <p className="text-3xl font-bold tabular-nums text-slate-900 dark:text-white">
              {streak}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              day{streak === 1 ? "" : "s"} running
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <LevelSwitcher />
          {totalDue > 0 && (
            <Link
              href="/study"
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-slate-900"
            >
              Start revising
            </Link>
          )}
        </div>
      </section>

      {/* ------------------------------------------------------------ areas */}
      {(["programme", "subject"] as const).map((kind) => {
        const areas = SUBJECTS.filter((s) => s.kind === kind);
        return (
          <section key={kind}>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {kind === "programme" ? "Your course" : "Subjects"}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {areas.map((area) => {
                const p = byId.get(area.id);
                return (
                  <li key={area.id}>
                    <Link
                      href={`/subjects/${area.id}`}
                      className="flex h-full flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4 transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-900"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: area.color }}
                        />
                        <h3 className="font-semibold text-slate-900 dark:text-white">
                          {area.name}
                        </h3>
                        {area.hasModel && (
                          <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            3D
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {area.tagline}
                      </p>

                      {p && p.total > 0 && (
                        <div className="mt-auto pt-2">
                          <div className="flex h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                            <span
                              className="block h-full bg-emerald-500"
                              style={{ width: `${Math.round(p.known * 100)}%` }}
                            />
                            <span
                              className="block h-full bg-amber-400"
                              style={{ width: `${Math.round(p.learning * 100)}%` }}
                            />
                          </div>
                          <p className="mt-1 text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                            {p.due > 0 ? `${p.due} due` : "nothing due"} · {p.total} cards
                          </p>
                        </div>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      {/* --------------------------------------------- shared tools & resources */}
      <section>
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Shared learning tools &amp; resources
        </h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {SHARED_TOOLS.map((tool) => (
            <li key={tool.href}>
              <Link
                href={tool.href}
                className="flex h-full flex-col rounded-lg border border-slate-200 p-3 transition-colors hover:bg-white dark:border-slate-700 dark:hover:bg-slate-900"
              >
                <span className="text-sm font-medium text-slate-900 dark:text-white">
                  {tool.name}
                </span>
                <span className="text-xs text-slate-600 dark:text-slate-400">
                  {tool.detail}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="border-t border-slate-200 pt-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
        {atLevel(SUBJECTS[0].overview, level)}
      </p>
    </div>
  );
}
