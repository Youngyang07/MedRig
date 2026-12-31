"use client";

import Link from "next/link";
import { useState } from "react";
import { SIMULATION_REGISTRY, simulationHref } from "@/lib/simulation-registry";
import { filterSimulations } from "@/lib/simulation-workspace";

const subjects = [...new Set(SIMULATION_REGISTRY.map(lab => lab.subject))].sort();
const formats = [...new Set(SIMULATION_REGISTRY.map(lab => lab.format))].sort();
const subjectName = (subject: string) => subject === "mbbs" ? "MBBS" : subject.charAt(0).toUpperCase() + subject.slice(1);

const control = "mt-1.5 block min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100";

export function SimulationLibrary() {
  const [subject, setSubject] = useState("all");
  const [format, setFormat] = useState("all");
  const [query, setQuery] = useState("");
  const rows = filterSimulations(SIMULATION_REGISTRY, { subject, format, query });
  const filtered = subject !== "all" || format !== "all" || query.trim() !== "";
  function reset() { setSubject("all"); setFormat("all"); setQuery(""); }

  return (
    <section aria-labelledby="simulation-library-title" className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-700 dark:bg-slate-900">
        <h2 id="simulation-library-title" className="text-xl font-bold tracking-tight">Simulation library</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <label className="min-w-0 text-sm font-semibold">Find a simulation
            <input type="search" value={query} onChange={e => setQuery(e.target.value)} className={control} placeholder="Search by mechanism, subject or model" />
          </label>
          <label className="min-w-0 text-sm font-semibold">Discipline
            <select value={subject} onChange={e => setSubject(e.target.value)} className={control}>
              <option value="all">All disciplines</option>
              {subjects.map(s => <option key={s} value={s}>{subjectName(s)} ({SIMULATION_REGISTRY.filter(lab => lab.subject === s).length})</option>)}
            </select>
          </label>
          <label className="min-w-0 text-sm font-semibold">Activity type
            <select value={format} onChange={e => setFormat(e.target.value)} className={control}>
              <option value="all">All activity types</option>
              {formats.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-slate-700">
          <p role="status" className="text-sm text-slate-600 dark:text-slate-300"><strong className="text-slate-900 dark:text-white">{rows.length}</strong> of {SIMULATION_REGISTRY.length} simulations</p>
          <button type="button" disabled={!filtered} onClick={reset} className="min-h-10 rounded-lg px-3 text-sm font-semibold text-teal-700 hover:bg-teal-50 disabled:opacity-40 dark:text-teal-300 dark:hover:bg-slate-800">Clear filters</button>
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center dark:border-slate-600">
          <h3 className="font-semibold">No matching simulations</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Try a broader search term or clear your filters.</p>
          <button type="button" onClick={reset} className="mt-4 rounded-lg bg-teal-700 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-800">Show all simulations</button>
        </div>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map(lab => (
            <li key={lab.subject + ":" + lab.id} className="min-w-0">
              <Link href={simulationHref(lab)} className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-500 hover:shadow-md motion-reduce:transition-none dark:border-slate-700 dark:bg-slate-900">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                  <span className="font-bold text-teal-700 dark:text-teal-300">{subjectName(lab.subject)}</span>
                  <span aria-hidden className="text-slate-400">·</span>
                  <span className="text-slate-600 dark:text-slate-300">{lab.format}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight">{lab.name}</h3>
                <p className="mt-2 mb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{lab.description}</p>
                <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3 text-sm font-semibold text-teal-700 dark:border-slate-700 dark:text-teal-300">
                  Launch activity <span aria-hidden className="text-lg group-hover:translate-x-0.5 motion-reduce:transform-none">→</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
