import Link from "next/link";

import { ALL_ENTRIES, ALL_TOPICS, SUBJECTS } from "@/lib/content";
import { QUIZ_QUESTIONS } from "@/lib/content/quiz";
import { LEARNING_LEVELS, LEVEL_META } from "@/lib/content-types";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-16">
      <section className="max-w-2xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
          3D models &amp; simulations
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          See it, run it, then remember it.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
          MedRig is a dynamic education platform for the life sciences. Rotate a real
          3D body and open any organ; run a process — a heartbeat, a meal, a cycle —
          one phase at a time while the model follows along; then keep what you
          learned with spaced-repetition revision. Every topic is written three times
          over, so the same page reads correctly whether you are sitting Class 12
          biology, a nursing paper, or first year MBBS.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/explore"
            className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-slate-900"
          >
            Open the 3D body
          </Link>
          <Link
            href="/physiology"
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Run a simulation
          </Link>
          <Link
            href="/subjects"
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Browse subjects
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
          Subjects covered
        </h2>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {SUBJECTS.map((subject) => (
            <li key={subject.id}>
              <Link
                href={`/subjects/${subject.id}`}
                className="flex h-full items-start gap-3 rounded-lg border border-transparent p-3 transition-colors hover:border-slate-200 hover:bg-white dark:hover:border-slate-700 dark:hover:bg-slate-900"
              >
                <span
                  aria-hidden
                  className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: subject.color }}
                />
                <span>
                  <span className="block font-medium text-slate-900 dark:text-white">
                    {subject.name}
                    {subject.hasModel && (
                      <span className="ml-2 rounded-full bg-slate-100 px-1.5 py-0.5 align-middle text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        3D
                      </span>
                    )}
                  </span>
                  <span className="block text-sm text-slate-600 dark:text-slate-400">
                    {subject.tagline}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-500">
                    {subject.topics.map((t) => t.name.replace(" System", "")).join(" · ")}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 grid grid-cols-2 gap-3 border-t border-slate-200 pt-8 sm:grid-cols-4 dark:border-slate-800">
        {[
          { value: SUBJECTS.length, label: "subjects" },
          { value: ALL_TOPICS.length, label: "topics" },
          { value: ALL_ENTRIES.length, label: "entries" },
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
