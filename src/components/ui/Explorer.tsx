"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";

import { LevelSwitcher, useLevel } from "@/components/ui/useLevel";
import { OrganPreview } from "@/components/ui/OrganPreview";
import { StructurePanel } from "@/components/ui/StructurePanel";
import { SYSTEMS } from "@/lib/anatomy/systems";
import {
  BODY_MODELS,
  atLevel,
  type AnatomyTopicId,
  type BodyModelId,
} from "@/lib/content-types";

// three.js must never run during SSR, and it is the heaviest thing in the
// bundle — so load it only in the browser, only when the explorer mounts.
const AnatomyViewer = dynamic(
  () => import("@/components/viewer/AnatomyViewer").then((m) => m.AnatomyViewer),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center text-sm text-slate-500">
        <OrganPreview ids={["heart"]} model="male" />
      </div>
    ),
  },
);

export function Explorer() {
  const { level } = useLevel();
  const [activeSystems, setActiveSystems] = useState<AnatomyTopicId[]>([
    "cardiovascular",
    "respiratory",
  ]);
  const [selectedId, setSelectedId] = useState<string | null>("heart");
  const [showLabels, setShowLabels] = useState(false);
  const [showShell, setShowShell] = useState(true);
  const [model, setModel] = useState<BodyModelId>("male");

  const shown = useMemo(
    () => SYSTEMS.filter((s) => activeSystems.includes(s.id as AnatomyTopicId)),
    [activeSystems],
  );

  // Derived, not memoized by hand: `shown` is at most a few dozen
  // structures, and the React Compiler handles the caching better than a
  // useMemo whose dependencies it cannot verify.
  const selected =
    shown
      .map((system) => {
        const structure = system.entries.find((st) => st.id === selectedId);
        return structure ? { structure, system } : null;
      })
      .find((hit) => hit !== null) ?? null;

  function toggleSystem(id: AnatomyTopicId) {
    setActiveSystems((current) =>
      current.includes(id) ? current.filter((s) => s !== id) : [...current, id],
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[260px_1fr_320px]">
      {/* ---------------------------------------------------- system picker */}
      <aside className="order-2 flex flex-col gap-4 lg:order-1">
        <div>
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Systems
          </h2>
          <ul className="flex flex-wrap gap-1.5 lg:flex-col">
            {SYSTEMS.map((system) => {
              const on = activeSystems.includes(system.id as AnatomyTopicId);
              return (
                <li key={system.id}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleSystem(system.id as AnatomyTopicId)}
                    className={`flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-sm transition-colors ${
                      on
                        ? "border-slate-300 bg-white font-medium text-slate-900 shadow-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                        : "border-transparent text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/60"
                    }`}
                  >
                    <span
                      aria-hidden
                      className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-black/10"
                      style={{
                        backgroundColor: on ? system.color : "transparent",
                        borderColor: system.color,
                        borderWidth: on ? 0 : 1.5,
                        borderStyle: "solid",
                      }}
                    />
                    <span className="truncate">{system.name.replace(" System", "")}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="space-y-2 border-t border-slate-200 pt-3 dark:border-slate-700">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            View
          </h2>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={showLabels}
              onChange={(e) => setShowLabels(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-slate-300 accent-slate-900 dark:accent-white"
            />
            Show all labels
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={showShell}
              onChange={(e) => setShowShell(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-slate-300 accent-slate-900 dark:accent-white"
            />
            Body outline
          </label>

          <div
            role="radiogroup"
            aria-label="Anatomical model"
            className="mt-1 inline-flex rounded-lg border border-slate-200 bg-slate-100/80 p-0.5 dark:border-slate-700 dark:bg-slate-800/80"
          >
            {BODY_MODELS.map((m) => (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={model === m.id}
                onClick={() => setModel(m.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  model === m.id
                    ? "bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {shown.length > 0 && (
          <div className="border-t border-slate-200 pt-3 dark:border-slate-700">
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Structures
            </h2>
            <ul className="space-y-0.5">
              {shown.flatMap((system) =>
                system.entries.map((st) => (
                  <li key={st.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(st.id)}
                      className={`w-full truncate rounded px-2 py-1 text-left text-sm transition-colors ${
                        selectedId === st.id
                          ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                          : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/60"
                      }`}
                    >
                      {st.name}
                    </button>
                  </li>
                )),
              )}
            </ul>
          </div>
        )}
      </aside>

      {/* ---------------------------------------------------------- canvas */}
      <div className="order-1 lg:order-2">
        <div className="relative h-[55vh] min-h-[360px] overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-b from-slate-50 to-slate-100 lg:h-[72vh] dark:border-slate-700 dark:from-slate-900 dark:to-slate-950">
          <AnatomyViewer
            systems={shown}
            selectedId={selectedId}
            showLabels={showLabels}
            showShell={showShell}
            onSelect={setSelectedId}
            model={model}
          />
          <p className="pointer-events-none absolute bottom-2 left-0 right-0 text-center text-[11px] text-slate-400">
            Drag to rotate · scroll to zoom · click a structure to study it
          </p>
        </div>
      </div>

      {/* ----------------------------------------------------- detail panel */}
      <aside className="order-3 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Detail
          </h2>
          <LevelSwitcher compact />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          {selected ? (
            <StructurePanel
              structure={selected.structure}
              level={level}
              accentColor={selected.system.color}
              model={model}
            />
          ) : shown.length === 0 ? (
            <p className="text-sm text-slate-500">
              Turn on a system to start exploring.
            </p>
          ) : (
            <div className="space-y-3">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                {shown.length === 1 ? shown[0].name : "Selected systems"}
              </h3>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {shown.length === 1
                  ? atLevel(shown[0].overview, level)
                  : "Click any structure in the model, or pick one from the list, to read about it."}
              </p>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
