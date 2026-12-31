import type { Metadata } from "next";
import Link from "next/link";
import { SimulationLibrary } from "@/components/ui/SimulationLibrary";

export const metadata: Metadata = {
  title: "Simulation Studio",
  description: "Explore MedRig's guided physiology, interactive scientific models and data labs.",
};

export default function StudioPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-3 py-5 sm:px-5 lg:px-7">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Simulation Studio</h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">Explore biological mechanisms, change experimental variables and follow guided physiological processes at your own pace.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:border-teal-500 dark:border-slate-600" href="/physiology">Reference activities</Link>
          <Link className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:border-teal-500 dark:border-slate-600" href="/animations">Scientific animations →</Link>
        </div>
      </header>
      <section aria-labelledby="featured-simulation" className="grid overflow-hidden rounded-2xl bg-slate-950 text-white shadow-sm md:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)]">
        <div className="flex flex-col items-start justify-center p-6 sm:p-8">
          <p className="text-sm font-medium text-teal-200">Featured guided simulation</p>
          <h2 id="featured-simulation" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">The Cardiac Cycle</h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-300">Explore one heartbeat phase by phase, inspect anatomy, and compare the supplied pressure, valve and volume readouts.</p>
          <Link href="/physiology/cardiac-cycle" className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-teal-300 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-teal-200">Open cardiac simulation →</Link>
        </div>
        <div aria-hidden="true" className="min-h-40 bg-[#073745] bg-[url('/dashboard/heart-banner.webp')] bg-cover bg-center md:min-h-64" />
      </section>
      <SimulationLibrary />
    </div>
  );
}
