"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

import { ModulePlayer } from "@/components/ui/ModulePlayer";
import { OrganPreview } from "@/components/ui/OrganPreview";
import { LevelSwitcher, useLevel } from "@/components/ui/useLevel";
import { ALL_TOPICS, SUBJECTS, getSubject, getTopic, searchEntries } from "@/lib/content";
import { PHYSIOLOGY_MODULES } from "@/lib/content/physiology";
import { getNow, getServerNow, subscribeClock } from "@/lib/study/clock";
import { subjectProgress } from "@/lib/study/session";
import { currentStreak, dayKey, getServerSnapshot, getSnapshot, subscribe } from "@/lib/study/store";
import { recentlyReviewed, reviewHistory, studyInsights } from "@/lib/study/insights";
import { link, panel } from "@/components/ui/dashboard/styles";
import { ActivityChart } from "@/components/ui/dashboard/ActivityChart";
import { DueForecast } from "@/components/ui/dashboard/DueForecast";
import { MasterySpread } from "@/components/ui/dashboard/MasterySpread";
import { RecentList } from "@/components/ui/dashboard/RecentList";

const Explorer = dynamic(() => import("@/components/ui/Explorer").then((mod) => mod.Explorer), {
  loading: () => <p role="status">Loading the anatomy explorer…</p>,
});

const explorer = {
  label: "3D anatomy explorer",
  detail: "Rotate the human body, isolate systems, and select structures.",
  href: "/explore",
};
const featuredSimulation = PHYSIOLOGY_MODULES.find((module) => module.id === "cardiac-cycle");

function findResults(query: string) {
  const matches = (...fields: string[]) =>
    fields.some((field) => field.toLowerCase().includes(query));

  return [
    ...SUBJECTS.filter((area) => matches(area.name, area.tagline)).map((area) => ({
      label: area.name, detail: area.kind === "programme" ? "Programme" : "Subject",
      href: `/subjects/${area.id}`,
    })),
    ...ALL_TOPICS.filter((topic) => matches(topic.name, topic.tagline)).map((topic) => ({
      label: topic.name, detail: getSubject(topic.subject)?.name ?? "Topic",
      href: `/subjects/${topic.subject}#topic-${topic.id}`,
    })),
    ...PHYSIOLOGY_MODULES.filter((module) => matches(module.name, module.tagline, "simulation")).map((module) => ({
      label: module.name, detail: "Simulation", href: `/physiology/${module.id}`,
    })),
    ...(matches(explorer.label, explorer.detail, "model atlas") ? [explorer] : []),
    ...searchEntries(query).map((entry) => ({
      label: entry.name, detail: getTopic(entry.topic)?.name ?? "Lesson",
      href: `/subjects/${entry.subject}#entry-${encodeURIComponent(entry.id)}`,
    })),
  ];
}

export function Dashboard() {
  const { level } = useLevel();
  const [activeLab, setActiveLab] = useState<"anatomy" | "simulation" | null>(null);
  const [simulationId, setSimulationId] = useState(featuredSimulation?.id);
  const simulation = PHYSIOLOGY_MODULES.find((module) => module.id === simulationId);
  const data = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const now = useSyncExternalStore(subscribeClock, getNow, getServerNow);
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const [showAll, setShowAll] = useState(false);
  const results = query ? findResults(query) : [];

  // Projections over the same store the stats above read, so nothing
  // here can drift from the figures beside it.
  const history = reviewHistory(data, now);
  const insights = studyInsights(data, level, now);
  const recent = recentlyReviewed(data, now);

  const progress = subjectProgress(data, level, now);
  const due = progress.reduce((total, area) => total + area.due, 0);
  const stats = [
    { label: "Cards due", value: due },
    { label: "Reviewed today", value: data.history[dayKey(now)] ?? 0 },
    { label: "Study streak", value: `${currentStreak(data, now)} d` },
    { label: "Familiar or mastered", value: progress.reduce((total, area) => total + Math.round(area.known * area.total), 0) },
  ];

  return (
    <div className="space-y-7">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl leading-none sm:text-5xl">Your learning dashboard</h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Review your progress and pick what to study next.
          </p>
        </div>
        <div className="sm:hidden"><LevelSwitcher compact /></div>
      </header>

      <div role="search" aria-label="Search MedRig">
        <label htmlFor="dashboard-search" className="mb-1.5 block text-sm font-semibold">Search MedRig</label>
        <input
          id="dashboard-search"
          type="search"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setShowAll(false);
          }}
          placeholder="Try heart, genetics, or cardiac cycle"
          className={`${panel} w-full px-4 py-2.5 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600`}
        />
      </div>

      {query ? (
        <section aria-labelledby="dashboard-results">
          <h2 id="dashboard-results" className="font-display text-2xl">Search results</h2>
          <p role="status" className="mb-3 text-sm text-slate-600 dark:text-slate-400">
            {results.length ? `${results.length} ${results.length === 1 ? "match" : "matches"}` : "No matches. Try a subject, topic, or simulation."}
          </p>
          {results.length > 0 && (
            <ul className={`${panel} divide-y divide-slate-200 dark:divide-slate-700`}>
              {(showAll ? results : results.slice(0, 12)).map((result, index) => (
                <li key={`${result.href}:${result.label}:${index}`}>
                  <Link href={result.href} className="block rounded-md px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800">
                    <span className="block font-semibold">{result.label}</span>
                    <span className="text-sm text-slate-600 dark:text-slate-400">{result.detail}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {results.length > 12 && (
            <button type="button" onClick={() => setShowAll(!showAll)} className={`${link} mt-3 text-sm`}>
              {showAll ? "Show fewer results" : "Show all results"}
            </button>
          )}
        </section>
      ) : (
        <>
          <section
            aria-labelledby="dashboard-hero"
            className="overflow-hidden rounded-3xl bg-slate-950 px-6 py-8 text-white sm:px-9 sm:py-10"
            style={{ backgroundImage: "radial-gradient(ellipse at 92% 10%, #126365, transparent 65%), linear-gradient(110deg, #0d2036, #092733)" }}
          >
            <div className="mb-4 sm:float-right sm:mb-0 sm:ml-4">
              <OrganPreview ids={["heart"]} model="male" />
            </div>
            <p className="mb-2 text-sm font-medium text-teal-200">3D Anatomy Lab</p>
            <h2 id="dashboard-hero" className="font-display max-w-lg text-4xl leading-none sm:text-5xl">
              Explore the human body
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-200">
              {explorer.detail} The viewer uses teaching meshes and identifies approximate shapes where applicable.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button
                type="button"
                aria-expanded={activeLab === "anatomy"}
                aria-controls="dashboard-anatomy"
                onClick={() => setActiveLab(activeLab === "anatomy" ? null : "anatomy")}
                className="rounded-lg bg-teal-200 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-teal-100"
              >
                {activeLab === "anatomy" ? "Close 3D model" : "Load interactive 3D model"}
              </button>
              <Link href={explorer.href} className="text-sm font-semibold text-teal-100 underline">
                Open full explorer
              </Link>
            </div>
          </section>

          <section id="dashboard-anatomy" aria-label="Interactive 3D anatomy" hidden={activeLab !== "anatomy"}>
            {activeLab === "anatomy" && <Explorer />}
          </section>

          <section aria-label="Study activity">
            <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-4">
              {stats.map(({ label, value }) => (
                <div key={label} className={`${panel} p-3 sm:p-4`}>
                  <dt className="text-xs text-slate-600 sm:text-sm dark:text-slate-400">{label}</dt>
                  <dd className="mt-1 text-xl font-semibold tabular-nums sm:text-2xl">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">Study progress is saved in this browser.</p>
          </section>

          <section aria-labelledby="dashboard-progress">
            <h2 id="dashboard-progress" className="font-display mb-3 text-3xl">Your progress</h2>
            {/* The two charts pair as a row; the spread bar and the recent
                list are short and full-width, so they do not get stretched
                to match a taller neighbour. */}
            <div className="grid gap-3 sm:grid-cols-2">
              <ActivityChart history={history} />
              <DueForecast
                forecast={insights.forecast}
                overdue={insights.overdue}
                unseen={insights.unseen}
              />
            </div>
            <div className="mt-3 grid gap-3">
              <MasterySpread spread={insights.spread} total={insights.total} />
              <RecentList items={recent} now={now} />
            </div>
          </section>

          <section aria-labelledby="dashboard-learning">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 id="dashboard-learning" className="font-display text-3xl">Continue learning</h2>
              <Link href="/subjects" className={`${link} text-sm`}>Browse all subjects</Link>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SUBJECTS.map((area) => {
                const status = progress.find((item) => item.id === area.id);
                const known = Math.round((status?.known ?? 0) * 100);
                return (
                  <li key={area.id} className={`${panel} flex flex-col overflow-hidden`}>
                    <div aria-hidden className="h-1" style={{ backgroundColor: area.color }} />
                    <div className="flex flex-1 flex-col p-4">
                      <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                        {area.kind === "programme" ? "Programme" : "Subject"} · {area.topics.length} topics
                      </p>
                      <h3 className="mt-1 font-display text-2xl leading-tight">{area.name}</h3>
                      <p className="mb-4 mt-1 text-sm text-slate-600 dark:text-slate-400">{area.tagline}</p>
                      <div className="mt-auto">
                        <div className="mb-1.5 flex justify-between gap-2 text-xs tabular-nums text-slate-600 dark:text-slate-400">
                          <span>{known}% familiar or mastered</span>
                          <span>{status?.due ?? 0} due</span>
                        </div>
                        <progress
                          aria-label={`${area.name} cards familiar or mastered`}
                          value={known}
                          max={100}
                          className="block h-1.5 w-full overflow-hidden rounded-full bg-slate-200 [&::-moz-progress-bar]:bg-teal-600 [&::-webkit-progress-bar]:bg-slate-200 [&::-webkit-progress-value]:bg-teal-600 dark:bg-slate-700 dark:[&::-webkit-progress-bar]:bg-slate-700"
                        />
                        <Link href={`/subjects/${area.id}`} className={`${link} mt-3 inline-block text-sm`}>
                          Open {area.short}
                        </Link>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="dashboard-practice">
            <h2 id="dashboard-practice" className="font-display mb-3 text-3xl">Practice and explore</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {featuredSimulation && (
                <article className={`${panel} p-4`}>
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Guided simulation · {featuredSimulation.steps.length} steps
                  </p>
                  <h3 className="mt-1 font-display text-2xl">{featuredSimulation.name}</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{featuredSimulation.tagline}</p>
                  <p className="mt-2 text-sm">First phase · {featuredSimulation.steps[0].title}</p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    <button
                      type="button"
                      aria-expanded={activeLab === "simulation"}
                      aria-controls="dashboard-simulation"
                      onClick={() => setActiveLab(activeLab === "simulation" ? null : "simulation")}
                      className={link}
                    >
                      {activeLab === "simulation" ? "Close simulation" : "Run a simulation here"}
                    </button>
                    <Link href="/physiology" className={link}>All simulations</Link>
                  </div>
                </article>
              )}
              <article className={`${panel} p-4`}>
                <h3 className="font-display text-2xl">Study room</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Review your due cards with spaced repetition, or test yourself with a quiz.
                </p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                  <Link href="/study" className={link}>Start revising</Link>
                  <Link href="/quiz" className={link}>Open quiz</Link>
                </div>
              </article>
            </div>
          </section>
          <section
            id="dashboard-simulation"
            aria-label="Interactive simulation"
            hidden={activeLab !== "simulation"}
          >
            {activeLab === "simulation" && simulation && (
              <div className="min-w-0 space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <label className="block min-w-0 text-sm font-semibold">
                    Simulation
                    <select
                      value={simulation.id}
                      onChange={(event) => setSimulationId(event.target.value)}
                      className={`${panel} mt-1 block max-w-full px-3 py-2 font-normal`}
                    >
                      {PHYSIOLOGY_MODULES.map((module) => (
                        <option key={module.id} value={module.id}>{module.name}</option>
                      ))}
                    </select>
                  </label>
                  <Link href={`/physiology/${simulation.id}`} className={`${link} text-sm`}>
                    Open full simulation
                  </Link>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  This guided teaching simulation uses an illustrative model and readouts.
                </p>
                <ModulePlayer key={simulation.id} module={simulation} />
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
