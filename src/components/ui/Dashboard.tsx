"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

import { useLevel } from "@/components/ui/useLevel";
import { SUBJECTS } from "@/lib/content";
import type { GroupProgress } from "@/lib/study/session";
import { getNow, getServerNow, subscribeClock } from "@/lib/study/clock";
import { buildSession, subjectProgress } from "@/lib/study/session";
import {
  currentStreak,
  dayKey,
  getServerSnapshot,
  getSnapshot,
  subscribe,
} from "@/lib/study/store";
import {
  recentlyReviewed,
  reviewHistory,
  studyInsights,
} from "@/lib/study/insights";
import { ActivityChart } from "@/components/ui/dashboard/ActivityChart";
import { BodySpotlight } from "@/components/ui/dashboard/BodySpotlight";
import { DueForecast } from "@/components/ui/dashboard/DueForecast";
import { MasterySpread } from "@/components/ui/dashboard/MasterySpread";
import { RecentList } from "@/components/ui/dashboard/RecentList";

const TOOLS = [
  { href: "/study", name: "Study room" },
  { href: "/quiz", name: "Quiz" },
  { href: "/explore", name: "3D body" },
  { href: "/physiology", name: "Simulations" },
] as const;

function greeting(now: number): string {
  // The clock store returns 0 before hydration, and a greeting derived
  // from the epoch would be wrong half the time. Stay neutral until the
  // real time arrives.
  if (now === 0) return "Welcome back";
  const hour = new Date(now).getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

/** One area as a row, so areas can be compared down a column. */
function AreaRow({ area }: { area: GroupProgress }) {
  const known = Math.round(area.known * 100);
  const learning = Math.round(area.learning * 100);

  return (
    <li>
      <Link
        href={`/subjects/${area.id}`}
        className="group grid grid-cols-[1fr_auto] items-baseline gap-x-5 gap-y-2 border-b py-3 sm:grid-cols-[minmax(0,14rem)_minmax(0,11rem)_1fr]"
        style={{ borderColor: "var(--rule)" }}
      >
        <span className="flex min-w-0 items-baseline gap-2">
          <span
            aria-hidden
            className="h-2 w-2 shrink-0 translate-y-[-1px] rounded-full"
            style={{ backgroundColor: area.color }}
          />
          <span
            className="font-display truncate text-[17px] leading-tight group-hover:underline"
            style={{ color: "var(--ink)" }}
          >
            {area.name}
          </span>
        </span>

        {/* Progress reads as a measurement, so it keeps its own column and
            a consistent baseline rather than sitting inside a card. */}
        <span className="col-span-2 sm:col-span-1 sm:self-center">
          <span
            className="flex h-[5px] w-full overflow-hidden rounded-full"
            style={{ backgroundColor: "var(--rule)" }}
          >
            <span
              className="block h-full"
              style={{ width: `${known}%`, backgroundColor: area.color }}
            />
            <span
              className="block h-full opacity-40"
              style={{ width: `${learning}%`, backgroundColor: area.color }}
            />
          </span>
        </span>

        <span
          className="justify-self-end text-right text-[13px] tabular-nums"
          style={{ color: area.due > 0 ? "var(--ink)" : "var(--muted)" }}
        >
          {area.due > 0 ? `${area.due} due` : "clear"}
        </span>
      </Link>
    </li>
  );
}

export function Dashboard() {
  const { level } = useLevel();
  const data = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const now = useSyncExternalStore(subscribeClock, getNow, getServerNow);

  const areas = subjectProgress(data, level, now);
  const totalDue = areas.reduce((n, a) => n + a.due, 0);
  const streak = currentStreak(data, now);
  const today = data.history[dayKey(now)] ?? 0;
  const known = areas.reduce((n, a) => n + Math.round(a.known * a.total), 0);

  // Point the learner at one place to start: whichever area is most
  // overdue. A dashboard that lists everything and recommends nothing
  // leaves the choosing to someone who opened it to be told.
  // Projections over the same store the rows above read, so nothing
  // here can drift from the totals beside it.
  const history = reviewHistory(data, now);
  const insights = studyInsights(data, level, now);
  const recent = recentlyReviewed(data, now);

  const next = [...areas].sort((a, b) => b.due - a.due)[0];
  const upcoming =
    next && next.due > 0
      ? buildSession(data, { level, subject: next.id as never, limit: 3 }, now)
          .map((s) => (s.card.kind === "recall" ? s.card.entry.name : "a question"))
          .slice(0, 3)
      : [];

  return (
    <div className="space-y-12">
      {/* ------------------------------------------------------------ hero */}
      <header>
        <div className="max-w-[34rem]">
          <p className="text-[13px]" style={{ color: "var(--muted)" }}>
            {greeting(now)}
          </p>
          <h1
            className="font-display mt-1 text-[2rem] leading-[1.15] sm:text-[2.4rem]"
            style={{ color: "var(--ink)" }}
          >
            {totalDue === 0
              ? "Nothing is due right now."
              : totalDue === 1
                ? "One card is waiting for you."
                : `${totalDue} cards are waiting for you.`}
          </h1>
        </div>
      </header>

      {/* --------------------------------------------------- next action */}
      <section
        className="grid gap-6 border-y py-6 sm:grid-cols-[1fr_auto] sm:items-center"
        style={{ borderColor: "var(--rule)" }}
      >
        {next && next.due > 0 ? (
          <div className="min-w-0">
            <p className="text-[13px]" style={{ color: "var(--muted)" }}>
              Most overdue
            </p>
            <p
              className="font-display mt-0.5 text-[1.45rem] leading-tight"
              style={{ color: "var(--ink)" }}
            >
              {next.name}
            </p>
            {upcoming.length > 0 && (
              <p className="mt-1 truncate text-[13px]" style={{ color: "var(--muted)" }}>
                Starting with {upcoming.join(", ")}
              </p>
            )}
            <Link
              href="/study"
              className="mt-4 inline-block rounded-md px-4 py-2 text-[14px] font-medium text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--accent)" }}
            >
              Start revising
            </Link>
          </div>
        ) : (
          <div className="min-w-0">
            <p
              className="font-display text-[1.45rem] leading-tight"
              style={{ color: "var(--ink)" }}
            >
              You are up to date.
            </p>
            <p className="mt-1 text-[14px]" style={{ color: "var(--muted)" }}>
              Open a subject and anything you read gets scheduled for revision.
            </p>
            <Link
              href="/subjects"
              className="mt-4 inline-block rounded-md border px-4 py-2 text-[14px] font-medium"
              style={{ borderColor: "var(--rule)", color: "var(--ink)" }}
            >
              Browse subjects
            </Link>
          </div>
        )}

        <dl className="flex gap-8 sm:gap-10">
          {[
            { label: "Reviewed today", value: today },
            { label: streak === 1 ? "Day running" : "Days running", value: streak },
            { label: "Mastered", value: known },
          ].map((stat) => (
            <div key={stat.label}>
              <dd
                className="text-[1.7rem] leading-none tabular-nums"
                style={{ color: "var(--ink)" }}
              >
                {stat.value}
              </dd>
              <dt className="mt-1.5 text-[12px]" style={{ color: "var(--muted)" }}>
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </section>

      {/* ------------------------------------------------- revision load */}
      <section className="grid gap-10 sm:grid-cols-2">
        <ActivityChart history={history} />
        <DueForecast
          forecast={insights.forecast}
          overdue={insights.overdue}
          unseen={insights.unseen}
        />
      </section>

      <MasterySpread spread={insights.spread} total={insights.total} />

      {/* --------------------------------------------------------- areas */}
      {(["programme", "subject"] as const).map((kind) => {
        const ids = new Set(SUBJECTS.filter((s) => s.kind === kind).map((s) => s.id));
        const rows = areas.filter((a) => ids.has(a.id as never));
        if (rows.length === 0) return null;
        return (
          <section key={kind}>
            <h2
              className="font-display mb-1 text-[15px]"
              style={{ color: "var(--muted)" }}
            >
              {kind === "programme" ? "Your course" : "Subjects"}
            </h2>
            <ul>
              {rows.map((area) => (
                <AreaRow key={area.id} area={area} />
              ))}
            </ul>
          </section>
        );
      })}

      {/* ----------------------------------------------- body + recency */}
      <section className="grid gap-10 lg:grid-cols-2">
        <BodySpotlight />
        <RecentList items={recent} now={now} />
      </section>

      {/* --------------------------------------------------------- tools */}
      <section>
        <h2 className="font-display mb-2 text-[15px]" style={{ color: "var(--muted)" }}>
          Tools
        </h2>
        <ul className="flex flex-wrap gap-2">
          {TOOLS.map((tool) => (
            <li key={tool.href}>
              <Link
                href={tool.href}
                className="inline-block rounded-md border px-3 py-1.5 text-[14px] transition-colors hover:border-current"
                style={{ borderColor: "var(--rule)", color: "var(--ink)" }}
              >
                {tool.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
