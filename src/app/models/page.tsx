import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ModelGrid } from "@/components/ui/ModelGrid";
import { getReferenceCatalogue } from "@/lib/reference-catalogue";

export const metadata: Metadata = { title: "3D Anatomy Lab" };

export default function ModelsPage() {
  const { organs, surfaces } = getReferenceCatalogue();
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-7 sm:py-10">
      <header>
        <p className="text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-300">Anatomy</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">3D Anatomy Lab</h1>
        <p className="mt-2 text-sm">Open a reference body to explore individual surfaces, or choose an organ below.</p>
        <Link className="mt-3 inline-block text-sm font-semibold underline" href="/explore">Open the teaching explorer →</Link>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        {(["female", "male"] as const).filter(sex => surfaces[sex]).map(sex => (
          <a key={sex} href={"/reference/MedRig-Atlas.html?body=" + sex}
            className="flex items-center gap-5 rounded-xl bg-[#082335] p-4 text-white hover:bg-[#103b49]">
            <Image src={"/reference/atlas/" + sex + "-reference.webp"} alt="" width={110} height={137} unoptimized className="h-28 w-24 rounded object-contain" />
            <div><h2 className="text-xl font-bold capitalize">{sex} reference body</h2>
              <p className="mt-1 text-sm text-teal-100">{surfaces[sex]?.toLocaleString("en-US")} indexed surfaces</p>
              <span className="mt-3 inline-block text-sm font-bold">Explore in 3D →</span></div>
          </a>
        ))}
      </div>
      <ModelGrid organs={organs} />
    </div>
  );
}
