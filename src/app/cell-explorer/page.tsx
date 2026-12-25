import Link from "next/link";
import type { Metadata } from "next";
import { CellExplorerLoader } from "@/components/ui/CellExplorerLoader";

export const metadata: Metadata = { title: "Cell & Microbe Explorer · MedRig", description: "Explore animal, plant and yeast cells, bacteria and viruses in 3D: cut them open, take a guided tour and compare simulated stains." };

export default function CellExplorerPage() {
  return <div className="mx-auto max-w-6xl space-y-5 p-5">
    <header className="rounded-2xl bg-slate-900 p-6 text-white">
      <p className="text-xs uppercase tracking-widest text-teal-300">MedRig Cell & Microbe Explorer</p>
      <h1 className="text-3xl font-bold">Walk inside cells, bacteria and viruses</h1>
      <p className="mt-2 max-w-3xl text-sm text-slate-200">Rotate, zoom and click any structure to learn what it does and how big it really is. Cut the outer layers open, take a guided tour, and compare illustrative colours with simulated H&amp;E and Gram staining.</p>
    </header>
    <CellExplorerLoader />
    <div className="flex flex-wrap gap-4 text-sm">
      <Link className="font-semibold underline" href="/subjects/microbiology">Microbiology lessons →</Link>
      <Link className="font-semibold underline" href="/simulations">Microbiology 3D labs →</Link>
      <Link className="font-semibold underline" href="/histology">Real micrographs in Histology &amp; Pathology →</Link>
    </div>
  </div>;
}
