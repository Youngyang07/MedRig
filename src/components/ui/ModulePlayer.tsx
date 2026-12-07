"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";

import { PhasePreview } from "@/components/ui/PhasePreview";
import { useLevel } from "@/components/ui/useLevel";
import { SYSTEMS, getSystem } from "@/lib/anatomy/systems";
import { atLevel, type PhysiologyModule } from "@/lib/content-types";

const AnatomyViewer = dynamic(
  () => import("@/components/viewer/AnatomyViewer").then((m) => m.AnatomyViewer),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center text-sm text-slate-500">
        Loading 3D model…
      </div>
    ),
  },
);

/** How long one full pass through the module takes, in ms. */
const CYCLE_MS = 9000;

/**
 * Steps a learner through one physiological process.
 *
 * The 3D model is driven by the current step's `highlights`, so the text
 * and the picture never disagree. Autoplay exists because processes like
 * the cardiac cycle only make sense in motion, but it can be paused —
 * reading a paragraph takes longer than a phase lasts.
 */
export function ModulePlayer({ module }: { module: PhysiologyModule }) {
  const { level } = useLevel();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const [interactive, setInteractive] = useState(false);
  const model = module.id === "menstrual-cycle" ? "female" : "male";
  const step = module.steps[index];
  const system = getSystem(module.topic);

  // Follow the curriculum timeline. An endpoint at 1 still needs a visible
  // hold before the teaching cycle loops back to its opening phase.
  const span = Math.max(0.08, (module.steps[index + 1]?.at ?? 1) - step.at);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setIndex(i => (i + 1) % module.steps.length);
    }, CYCLE_MS * span / speed);
    return () => window.clearTimeout(timer);
  }, [playing, index, span, speed, module.steps.length]);

  // Any system that owns a highlighted structure is shown, so a module can
  // span systems (gas exchange reaches into the cardiovascular system)
  // without having to list them separately.
  const shownSystems = useMemo(() => {
    const ids = new Set(module.steps.flatMap((s) => s.highlights ?? []));
    return SYSTEMS.filter((sys) => sys.entries.some((st) => ids.has(st.id)));
  }, [module]);

  const readouts = Object.entries(step.readouts ?? {});

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_380px]">
      {/* ---------------------------------------------------------- canvas */}
      <div className="space-y-3">
        <div className="relative h-[46vh] min-h-[320px] overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-b from-slate-50 to-slate-100 lg:h-[60vh] dark:border-slate-700 dark:from-slate-900 dark:to-slate-950">
          {interactive ? (
          <AnatomyViewer
            systems={shownSystems}
            selectedId={null}
            focusIds={step.highlights ?? []}
            // Only the structures this step highlights get labelled —
            // labelling everything turns the chest into a pile of
            // overlapping pills.
            showLabels={false}
            model={model}
            showShell
            onSelect={() => {
              /* Selection is driven by the module's steps here, not by clicks. */
            }}
          />
          ) : (
            <div className="h-full text-slate-800 dark:text-slate-100">
              <PhasePreview key={step.id} moduleId={module.id} step={step} model={model} />
            </div>
          )}
        </div>
        <button type="button" aria-pressed={interactive} onClick={() => setInteractive(!interactive)}
          className="rounded-md border px-3 py-1.5 text-sm">
          {interactive ? "Show rendered views" : "Explore interactive 3D"}
        </button>

        {/* Timeline. Each step is a button so the whole process stays
            keyboard-reachable, not just scrubbing by mouse. */}
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-slate-900"
            >
              {playing ? "Pause" : "Play"}
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setIndex((i) => (i - 1 + module.steps.length) % module.steps.length);
              }}
              className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              ‹ Prev
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setIndex((i) => (i + 1) % module.steps.length);
              }}
              className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Next ›
            </button>
            <label className="text-xs">Speed <select value={speed} onChange={e => setSpeed(Number(e.target.value))} className="rounded border bg-transparent p-1">
              {[0.5, 1, 2].map(rate => <option key={rate} value={rate}>{rate}×</option>)}
            </select></label>
            <span className="ml-auto text-xs text-slate-500 dark:text-slate-400">
              Step {index + 1} of {module.steps.length}
            </span>
          </div>

          <ol className="flex gap-1">
            {module.steps.map((s, i) => (
              <li key={s.id} className="flex-1">
                <button
                  type="button"
                  title={s.title}
                  aria-current={i === index ? "step" : undefined}
                  onClick={() => {
                    setPlaying(false);
                    setIndex(i);
                  }}
                  className={`h-1.5 w-full rounded-full transition-colors ${
                    i === index
                      ? "bg-slate-900 dark:bg-white"
                      : i < index
                        ? "bg-slate-400 dark:bg-slate-500"
                        : "bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600"
                  }`}
                >
                  <span className="sr-only">{s.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* ------------------------------------------------------ step detail */}
      <aside className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            This step
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <div className="mb-2 flex items-baseline gap-2">
            <span
              aria-hidden
              className="text-xs font-semibold tabular-nums"
              style={{ color: system?.color }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-base font-semibold leading-tight text-slate-900 dark:text-white">
              {step.title}
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {atLevel(step.detail, level)}
          </p>

          {readouts.length > 0 && (
            <dl className="mt-4 space-y-1.5 border-t border-slate-200 pt-3 dark:border-slate-700">
              {readouts.map(([key, value]) => (
                <div key={key} className="flex items-baseline justify-between gap-3">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">{key}</dt>
                  <dd className="text-right text-xs font-medium tabular-nums text-slate-800 dark:text-slate-200">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="rounded-xl bg-slate-100 p-4 dark:bg-slate-800/50">
          <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            The whole process
          </h3>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {atLevel(module.overview, level)}
          </p>
        </div>
      </aside>
    </div>
  );
}
