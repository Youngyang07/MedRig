import Link from "next/link";
import { MICRO_LABS } from "@/lib/microbiology-labs";
import { BIOCHEMISTRY_LABS } from "@/lib/biochemistry-labs";
import { GENETICS_LABS } from "@/lib/genetics-labs";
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
        <Link href="/simulations" className="mb-3 inline-block font-semibold text-teal-700 dark:text-teal-300">Open searchable Simulation Studio →</Link><h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Simulations
        </h1>
        <p className="mt-0.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Anatomy tells you what a structure is. A simulation shows you what it
          does — scrub through a process one phase at a time and watch the 3D model
          highlight whatever is happening right then, with the numbers that go with it.
        </p>
      </div>
      <section className="mb-7"><h2 className="mb-3 text-xl font-bold">Genetics simulations</h2><div className="grid gap-3 sm:grid-cols-2">{GENETICS_LABS.map(lab=><Link key={lab.id} href={`/subjects/genetics#topic-${lab.topic}`} className="rounded-xl border border-teal-200 bg-white p-4 hover:shadow-md dark:border-teal-800 dark:bg-slate-900"><p className="text-xs font-semibold text-teal-700 dark:text-teal-300">Interactive lab</p><h3 className="mt-1 font-semibold">{lab.name}</h3><p className="text-sm text-slate-600 dark:text-slate-400">{lab.description}</p></Link>)}</div></section>
      <section className="mb-7"><h2 className="mb-3 text-xl font-bold">Biochemistry simulations</h2><div className="grid gap-3 sm:grid-cols-2">{BIOCHEMISTRY_LABS.map(lab=><Link key={lab.id} href={`/subjects/biochemistry#entry-${lab.id}`} className="rounded-xl border border-teal-200 bg-white p-4 hover:shadow-md dark:border-teal-800 dark:bg-slate-900"><p className="text-xs font-semibold text-teal-700 dark:text-teal-300">Interactive lab</p><h3 className="mt-1 font-semibold">{lab.name}</h3><p className="text-sm text-slate-600 dark:text-slate-400">{lab.description}</p></Link>)}</div></section>
      <section className="mb-7"><h2 className="mb-3 text-xl font-bold">Microbiology 3D simulations</h2><div className="grid gap-3 sm:grid-cols-2">{MICRO_LABS.map(lab=><Link key={lab.id} href={`/subjects/microbiology#entry-${lab.id}`} className="rounded-xl border border-teal-200 bg-white p-4 hover:shadow-md dark:border-teal-800 dark:bg-slate-900"><p className="text-xs font-semibold text-teal-700 dark:text-teal-300">3D teaching lab</p><h3 className="mt-1 font-semibold">{lab.name}</h3><p className="text-sm text-slate-600 dark:text-slate-400">{lab.description}</p></Link>)}</div></section>
      <ModuleList showRenders={catalogue.organs.length > 0} />
      {catalogue.lessons.length > 0 && <CourseActivities lessons={catalogue.lessons} />}
    </div>
  );
}
