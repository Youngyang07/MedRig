import type { Metadata } from "next";

import { ModuleList } from "@/components/ui/ModuleList";

export const metadata: Metadata = {
  title: "Physiology",
  description:
    "Step through physiological processes — the cardiac cycle, gas exchange, nephron function — with a 3D model that follows along.",
};

export default function PhysiologyPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <div className="mb-5">
        <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Physiology modules
        </h1>
        <p className="mt-0.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Anatomy tells you what a structure is. These walk you through what it
          actually does, one step at a time, with the model highlighting whatever is
          happening right then.
        </p>
      </div>
      <ModuleList />
    </div>
  );
}
