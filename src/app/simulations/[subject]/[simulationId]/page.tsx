import { findDataLab } from "@/lib/data-labs";
import { ScientificDataLab } from "@/components/ui/ScientificDataLab";
import { DrugScienceLab } from "@/components/ui/DrugScienceLab";
import { AnimationPlayer } from "@/components/animation/AnimationPlayer";
import { animationsFor } from "@/lib/animations/registry";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { SIMULATION_REGISTRY, findSimulation, simulationHref } from "@/lib/simulation-registry";
import { GeneticsLab } from "@/components/ui/GeneticsLab";
import { BiochemistryLab } from "@/components/ui/BiochemistryLab";
import { MicrobiologyLab } from "@/components/ui/MicrobiologyLab";

export function generateStaticParams() {
  return SIMULATION_REGISTRY.map(l => ({ subject: l.subject, simulationId: l.id }));
}

export default async function SimulationPage({ params }: { params: Promise<{ subject: string; simulationId: string }> }) {
  const { subject, simulationId } = await params;
  const lab = findSimulation(subject, simulationId);
  if (!lab) notFound();
  if (lab.subject === "physiology") redirect("/physiology/" + lab.id);
  const related = SIMULATION_REGISTRY.filter(l => l.subject === lab.subject && l.id !== lab.id).slice(0, 3);
  const animations = animationsFor(lab.id === "gene-expression" ? "transcription-translation" : lab.id === "dna-replication" ? "dna-structure" : lab.id);
  return (
    <div className="mx-auto max-w-7xl space-y-5 px-3 py-5 sm:px-5 lg:px-7">
      <nav aria-label="Simulation navigation" className="flex flex-wrap items-center gap-3 text-sm">
        <Link className="font-semibold text-teal-700 dark:text-teal-300" href="/simulations">← Simulation Studio</Link>
        <span aria-hidden className="text-slate-400">/</span>
        <span className="capitalize">{lab.subject === "mbbs" ? "MBBS" : lab.subject}</span>
      </nav>
      <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-700 dark:bg-slate-900">
        <p className="text-sm font-semibold text-teal-700 dark:text-teal-300">{lab.format}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{lab.name}</h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">{lab.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link className="rounded-lg border px-4 py-2.5 text-sm font-semibold hover:border-teal-500" href={"/subjects/" + lab.subject + "#topic-" + lab.topic}>Read underlying lesson →</Link>
          <Link className="rounded-lg border px-4 py-2.5 text-sm font-semibold hover:border-teal-500" href="/quiz">Practice assessments →</Link>
        </div>
      </header>
      <div aria-label="Interactive activity" className="min-w-0">
        {findDataLab(lab.id) ? <ScientificDataLab id={lab.id} /> : lab.subject === "genetics" ? <GeneticsLab topic={lab.topic} initialLab={lab.id} /> : lab.subject === "biochemistry" ? <BiochemistryLab topic={lab.topic} entry={lab.id} /> : lab.subject === "microbiology" ? <MicrobiologyLab entry={lab.id} /> : <DrugScienceLab entry={lab.id} />}
      </div>
      {animations.length > 0 && <section className="space-y-4" aria-label="Related animations"><h2 className="text-xl font-bold">Mechanism animations</h2>{animations.map(a => <AnimationPlayer key={a.id} animation={a} />)}</section>}
      {related.length > 0 && <section aria-labelledby="related-activities"><h2 id="related-activities" className="mb-3 text-xl font-bold">Related activities</h2><ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{related.map(l => <li key={l.id}><Link className="block h-full rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-500 dark:border-slate-700 dark:bg-slate-900" href={simulationHref(l)}><span className="text-xs text-slate-600 dark:text-slate-300">{l.format}</span><h3 className="mt-1 font-semibold">{l.name}</h3><p className="mt-2 text-sm text-teal-700 dark:text-teal-300">Open activity →</p></Link></li>)}</ul></section>}
    </div>
  );
}
