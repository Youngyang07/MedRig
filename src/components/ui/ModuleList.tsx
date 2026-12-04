"use client";

import Link from "next/link";
import Image from "next/image";

import { useLevel } from "@/components/ui/useLevel";
import { getSystem } from "@/lib/anatomy/systems";
import { PHYSIOLOGY_MODULES } from "@/lib/content/physiology";
import { LEARNING_LEVELS, LEVEL_META, atLevel } from "@/lib/content-types";

export function ModuleList({ showRenders = true }: { showRenders?: boolean }) {
  const { level } = useLevel();
  const rank = LEARNING_LEVELS.indexOf(level);

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {PHYSIOLOGY_MODULES.map((module) => {
        const system = getSystem(module.topic);
        // A module authored for nursing and above is still listed to a
        // school-level learner, but flagged — hiding it would make the
        // app feel broken rather than appropriately pitched.
        const beyond = LEARNING_LEVELS.indexOf(module.minLevel) > rank;

        return (
          <li key={module.id}>
            <Link
              href={`/physiology/${module.id}`}
              className="flex h-full flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4 transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-900"
            >
              {showRenders && <Image src={"/reference/phases/" + module.id + "/" + module.steps[0].id + ".png"} alt="" unoptimized
                width={720} height={495} className="h-32 w-full rounded-lg bg-slate-100 object-contain" />}
              <div className="flex items-center gap-2">
                <span
                  aria-hidden
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: system?.color }}
                />
                <h2 className="font-semibold leading-tight text-slate-900 dark:text-white">
                  {module.name}
                </h2>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">{module.tagline}</p>
              <p className="line-clamp-3 text-xs leading-relaxed text-slate-500 dark:text-slate-500">
                {atLevel(module.overview, level)}
              </p>
              <div className="mt-auto flex items-center gap-2 pt-1 text-[11px] text-slate-500 dark:text-slate-400">
                <span>{module.steps.length} steps</span>
                {beyond && (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 font-medium text-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
                    Pitched at {LEVEL_META[module.minLevel].label}+
                  </span>
                )}
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
