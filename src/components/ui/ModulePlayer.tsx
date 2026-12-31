"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";

import { PhasePreview } from "@/components/ui/PhasePreview";
import { useLevel } from "@/components/ui/useLevel";
import { SYSTEMS } from "@/lib/anatomy/systems";
import { atLevel, type PhysiologyModule } from "@/lib/content-types";
import { nextPlayback, readoutComparison } from "@/lib/simulation-workspace";

const AnatomyViewer = dynamic(
  () => import("@/components/viewer/AnatomyViewer").then(m => m.AnatomyViewer),
  { ssr: false, loading: () => <div role="status" className="flex h-full items-center justify-center text-sm">Loading 3D model…</div> },
);
const CYCLE_MS = 9000;
const button = "inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800";

export function ModulePlayer({ module }: { module: PhysiologyModule }) {
  const { level } = useLevel();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [repeat, setRepeat] = useState(true);
  const [interactive, setInteractive] = useState(false);
  const [referenceIndex, setReferenceIndex] = useState<number | null>(null);
  const model = module.id === "menstrual-cycle" ? "female" : "male";
  const step = module.steps[index];
  const reference = referenceIndex === null ? undefined : module.steps[referenceIndex];
  const count = module.steps.length;
  const readouts = readoutComparison(step.readouts ?? {}, reference?.readouts ?? {});
  const span = Math.max(0.08, (module.steps[index + 1]?.at ?? 1) - step.at);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const next = nextPlayback(index, count, repeat);
      setIndex(next.index);
      setPlaying(next.playing);
    }, CYCLE_MS * span / speed);
    return () => window.clearTimeout(timer);
  }, [playing, index, span, speed, count, repeat]);

  const shownSystems = useMemo(() => {
    const ids = new Set(module.steps.flatMap(s => s.highlights ?? []));
    return SYSTEMS.filter(sys => sys.entries.some(st => ids.has(st.id)));
  }, [module]);

  function selectPhase(next: number) {
    setPlaying(false);
    setIndex(Math.min(count - 1, Math.max(0, next)));
  }

  function togglePlayback() {
    if (playing) { setPlaying(false); return; }
    if (!repeat && index === count - 1) setIndex(0);
    setPlaying(true);
  }

  return (
    <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(280px,340px)]">
      <div className="min-w-0 space-y-4">
        <section aria-label="Simulation visual and playback" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3 dark:border-slate-700">
            <div className="text-sm font-semibold">{interactive ? "Interactive 3D anatomy" : "Rendered anatomy reference"}</div>
            <div role="group" aria-label="Visual mode" className="flex flex-wrap gap-1">
              <button type="button" aria-pressed={!interactive} onClick={() => setInteractive(false)} className={button + (!interactive ? " bg-teal-50 text-teal-900 dark:bg-teal-950 dark:text-teal-200" : "")}>Rendered view</button>
              <button type="button" aria-pressed={interactive} onClick={() => setInteractive(true)} className={button + (interactive ? " bg-teal-50 text-teal-900 dark:bg-teal-950 dark:text-teal-200" : "")}>Interactive 3D</button>
            </div>
          </div>
          <div className="relative h-[48vh] min-h-[340px] overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100 sm:min-h-[420px] xl:h-[58vh] dark:from-slate-900 dark:to-slate-950">
            {interactive ? (
              <AnatomyViewer systems={shownSystems} selectedId={null} focusIds={step.highlights ?? []} showLabels={false} model={model} showShell onSelect={() => { /* focus follows the active phase */ }} />
            ) : (
              <div className="h-full text-slate-800 dark:text-slate-100">
                <PhasePreview key={step.id} moduleId={module.id} step={step} model={model} />
              </div>
            )}
          </div>
          <div className="border-t border-slate-200 px-4 py-4 dark:border-slate-700">
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" onClick={togglePlayback} className="inline-flex min-h-11 min-w-24 items-center justify-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800">{playing ? "Pause" : "Play"}</button>
              <button type="button" className={button} onClick={() => selectPhase((index - 1 + count) % count)}>← Previous</button>
              <button type="button" className={button} onClick={() => selectPhase((index + 1) % count)}>Next →</button>
              <button type="button" className={button} onClick={() => selectPhase(0)}>Restart</button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              <label className="flex items-center gap-2 text-sm">Speed <select value={speed} onChange={e => setSpeed(Number(e.target.value))} className="min-h-10 rounded-lg border border-slate-300 bg-white px-2 dark:border-slate-600 dark:bg-slate-900">{[0.5, 1, 2].map(rate => <option key={rate} value={rate}>{rate}×</option>)}</select></label>
              <label className="inline-flex min-h-10 items-center gap-2 text-sm"><input type="checkbox" checked={repeat} onChange={e => setRepeat(e.target.checked)} className="size-4 accent-teal-700" /> Repeat cycle</label>
              <span className="text-xs text-slate-500 dark:text-slate-400">Illustrative timing · not real time</span>
            </div>
            <label className="mt-4 block text-sm font-semibold">
              <span className="flex justify-between gap-3"><span>Scrub through phases</span><span className="tabular-nums">{index + 1} / {count}</span></span>
              <input aria-valuetext={step.title} type="range" min={0} max={count - 1} value={index} onChange={e => selectPhase(Number(e.target.value))} className="mt-2 h-8 w-full cursor-pointer accent-teal-700" />
            </label>
          </div>
        </section>

        <section aria-labelledby="active-phase-title" className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-700 dark:bg-slate-900">
          <div aria-live={playing ? "off" : "polite"}>
            <p className="text-sm font-semibold text-teal-700 dark:text-teal-300">Phase {index + 1} of {count}</p>
            <h2 id="active-phase-title" className="mt-1 text-2xl font-bold tracking-tight">{step.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">{atLevel(step.detail, level)}</p>
          </div>
          {readouts.length > 0 && (
            <div className="mt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold">Illustrative readouts</h3>
                <div className="flex flex-wrap gap-2">
                  <button type="button" className={button} disabled={index === referenceIndex || !step.readouts || !Object.keys(step.readouts).length} onClick={() => { setPlaying(false); setReferenceIndex(index); }}>Pin phase for comparison</button>
                  {reference && <button type="button" onClick={() => setReferenceIndex(null)} className={button}>Clear pinned phase</button>}
                </div>
              </div>
              {reference ? (
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <caption className="sr-only">Current and pinned phase readouts</caption>
                    <thead className="text-xs text-slate-600 dark:text-slate-300"><tr><th scope="col" className="p-2">Measurement</th><th scope="col" className="p-2">Current: {step.title}</th><th scope="col" className="p-2">Pinned: {reference.title}</th></tr></thead>
                    <tbody>{readouts.map(row => <tr key={row.label} className="border-t border-slate-200 dark:border-slate-700"><th scope="row" className="p-2 font-medium">{row.label}</th><td className="p-2 tabular-nums">{row.current ?? "Not provided"}</td><td className="p-2 tabular-nums">{row.reference ?? "Not provided"}</td></tr>)}</tbody>
                  </table>
                </div>
              ) : (
                <dl className="mt-3 grid gap-2 sm:grid-cols-2">{readouts.map(row => <div key={row.label} className="rounded-lg bg-slate-100 p-3 dark:bg-slate-800"><dt className="text-xs text-slate-600 dark:text-slate-300">{row.label}</dt><dd className="mt-1 break-words font-semibold tabular-nums">{row.current}</dd></div>)}</dl>
              )}
            </div>
          )}
        </section>
      </div>
      <aside className="min-w-0 space-y-4">
        <section aria-labelledby="phase-list-title" className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <h2 id="phase-list-title" className="text-lg font-bold">Process timeline</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Select any phase to pause and explore it.</p>
          <ol className="mt-4 grid gap-2">
            {module.steps.map((phase, i) => (
              <li key={phase.id}>
                <button type="button" aria-current={i === index ? "step" : undefined} onClick={() => selectPhase(i)} className={"flex min-h-12 w-full items-center gap-3 rounded-lg border p-3 text-left text-sm " + (i === index ? "border-teal-600 bg-teal-50 font-semibold text-teal-950 dark:bg-teal-950 dark:text-teal-100" : "border-slate-200 hover:border-teal-500 dark:border-slate-700")}>
                  <span aria-hidden className={"grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold tabular-nums " + (i === index ? "bg-teal-700 text-white" : "bg-slate-100 dark:bg-slate-800")}>{i + 1}</span>
                  <span className="min-w-0 flex-1">{phase.title}</span>
                  {referenceIndex === i && <span className="text-xs font-medium text-teal-700 dark:text-teal-300">Pinned</span>}
                </button>
              </li>
            ))}
          </ol>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <h2 className="text-lg font-bold">Process overview</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">{atLevel(module.overview, level)}</p>
          <p className="mt-3 border-t border-slate-200 pt-3 text-xs leading-relaxed text-slate-600 dark:border-slate-700 dark:text-slate-300">Teaching model for study only. Visual changes and example measurements do not represent a clinically validated physiological simulation.</p>
        </section>
      </aside>
    </div>
  );
}
