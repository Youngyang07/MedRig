import type { Metadata } from "next";

import { ModuleList } from "@/components/ui/ModuleList";
import { CourseActivities } from "@/components/ui/CourseActivities";
import { getReferenceCatalogue } from "@/lib/reference-catalogue";

export const metadata: Metadata = {
  title: "Simulations",
  description:
    "Step through a physiological process one phase at a time — the cardiac cycle, digestion, the stress response, the menstrual cycle and more — with the 3D model highlighting whatever is happening.",
};

export default function PhysiologyPage() {
  const catalogue = getReferenceCatalogue();
  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <div className="mb-5">
        <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Simulations
        </h1>
        <p className="mt-0.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Anatomy tells you what a structure is. A simulation shows you what it
          does — scrub through a process one phase at a time and watch the 3D model
          highlight whatever is happening right then, with the numbers that go with it.
        </p>
      </div>
      <ModuleList showRenders={catalogue.organs.length > 0} />
      {catalogue.lessons.length > 0 && <CourseActivities lessons={catalogue.lessons} />}
    </div>
  );
}
