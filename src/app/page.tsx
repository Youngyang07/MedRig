import Link from "next/link";

import { SYSTEMS, ALL_STRUCTURES } from "@/lib/anatomy/systems";
import { PHYSIOLOGY_MODULES } from "@/lib/anatomy/physiology";
import { QUIZ_QUESTIONS } from "@/lib/anatomy/quiz";
import { LEARNING_LEVELS, LEVEL_META } from "@/lib/anatomy/types";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-16">
      <section className="max-w-2xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
          Human anatomy &amp; physiology
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Learn the body in three dimensions — at your level.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
          MedRig is an interactive anatomy atlas and physiology trainer. Rotate the
          body, click any structure, and read about it in the depth that matches your
          course — whether you are sitting Class 12 biology, a nursing paper, or first
          year MBBS.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/explore"
            className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-slate-900"
          >
            Start exploring
          </Link>
          <Link
            href="/physiology"
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Physiology modules
          </Link>
        </div>
      </section>

      {/* -------------------------------------------------------- the levels */}
      <section className="mt-14">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          One atlas, three depths
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Every structure is written three times over. Switch level any time — the
          model stays the same, the explanation changes with you.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {LEARNING_LEVELS.map((level) => (
            <li
              key={level}
              className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white">
                {LEVEL_META[level].label}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {LEVEL_META[level].audience}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------------- the systems */}
      <section className="mt-14">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Systems covered
        </h2>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {SYSTEMS.map((system) => (
            <li key={system.id}>
              <Link
                href="/explore"
                className="flex items-start gap-3 rounded-lg border border-transparent p-3 transition-colors hover:border-slate-200 hover:bg-white dark:hover:border-slate-700 dark:hover:bg-slate-900"
              >
                <span
                  aria-hidden
                  className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: system.color }}
                />
                <span>
                  <span className="block font-medium text-slate-900 dark:text-white">
                    {system.name}
                  </span>
                  <span className="block text-sm text-slate-600 dark:text-slate-400">
                    {system.tagline}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 grid gap-3 border-t border-slate-200 pt-8 sm:grid-cols-3 dark:border-slate-800">
        {[
          { value: ALL_STRUCTURES.length, label: "labelled structures" },
          { value: PHYSIOLOGY_MODULES.length, label: "physiology modules" },
          { value: QUIZ_QUESTIONS.length, label: "quiz questions" },
        ].map((stat) => (
          <div key={stat.label}>
            <p className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
              {stat.value}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">{stat.label}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
