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
    <div className="mx-auto max-w-7xl px-4 py-5">
      <nav className="mb-3 text-xs text-slate-500 dark:text-slate-400">
        <Link href="/physiology" className="hover:text-slate-900 dark:hover:text-white">
          Physiology
        </Link>
        <span aria-hidden> / </span>
        <span className="text-slate-700 dark:text-slate-300">{physModule.name}</span>
      </nav>

      <div className="mb-4">
        <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
          {physModule.name}
        </h1>
        <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
          {physModule.tagline}
        </p>
      </div>

      <Link className="mb-4 inline-block text-sm font-semibold underline" href={revisionHref("module","anatomy","physiology-" + physModule.id)}>Module mind map &amp; notes →</Link>
      <ModulePlayer module={physModule} />
    </div>
  );
}
