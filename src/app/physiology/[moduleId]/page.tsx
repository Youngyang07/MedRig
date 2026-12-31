import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { revisionHref } from "@/lib/revision-links";
import { ModulePlayer } from "@/components/ui/ModulePlayer";
import { PHYSIOLOGY_MODULES, getModule } from "@/lib/content/physiology";

/** Pre-render every module: the set is small, known, and fully static. */
export function generateStaticParams() {
  return PHYSIOLOGY_MODULES.map((m) => ({ moduleId: m.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}): Promise<Metadata> {
  const { moduleId } = await params;
  const physModule = getModule(moduleId);
  if (!physModule) return { title: "Module not found" };
  return { title: physModule.name, description: physModule.tagline };
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}) {
  const { moduleId } = await params;
  const physModule = getModule(moduleId);
  if (!physModule) notFound();

  return (
    <div className="mx-auto max-w-7xl space-y-4 px-3 py-5 sm:px-5 lg:px-7">
      <nav aria-label="Simulation navigation" className="flex flex-wrap items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
        <Link href="/simulations" className="hover:text-slate-900 dark:hover:text-white">
          Simulation Studio
        </Link>
        <span aria-hidden> / </span>
        <span className="text-slate-700 dark:text-slate-300">{physModule.name}</span>
      </nav>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {physModule.name}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {physModule.tagline}
        </p>
      </div>

      <Link className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-teal-700 hover:border-teal-500 dark:border-slate-600 dark:text-teal-300" href={revisionHref("module","anatomy","physiology-" + physModule.id)}>Module mind map &amp; notes →</Link>
      <ModulePlayer module={physModule} />
    </div>
  );
}
