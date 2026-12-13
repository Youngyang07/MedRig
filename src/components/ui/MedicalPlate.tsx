"use client";

import Image from "next/image";
import { useState } from "react";

const anatomy: Record<string, [string, string]> = {
  heart: ["heart", "Heart"], nephron: ["left-kidney", "Left kidney"], alveoli: ["left-lung", "Left lung"],
  auditory: ["external-ear", "External ear"], bilirubin: ["liver", "Liver"],
};

export function MedicalPlate({ plate, title, description }: { plate: string; title: string; description: string }) {
  const [enlarged, setEnlarged] = useState(false);
  const reference = anatomy[plate];
  return <figure className="space-y-3 rounded-xl border p-3">
    <header className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-semibold">{title}</h3>
      <button type="button" aria-pressed={enlarged} onClick={() => setEnlarged(!enlarged)}
        className="rounded border px-3 py-1.5 text-sm">{enlarged ? "Fit diagram" : "Enlarge diagram"}</button>
    </header>
    <div className="overflow-auto rounded-lg" tabIndex={enlarged ? 0 : undefined} role="region" aria-label={title}>
      <Image src={"/medical-plates/" + plate + ".svg"} width={800} height={480} unoptimized alt={description}
        style={{ width: enlarged ? "max(135%, 1000px)" : "100%", maxWidth: "none", height: "auto" }} />
    </div>
    {plate === "alveoli" && <figure className="space-y-2 overflow-hidden rounded-lg border">
      <Image src="/medical-plates/alveolar-tissue.svg" width={1200} height={740} unoptimized
        alt="Illustrative alveolar septum and magnified epithelial, basal lamina and endothelial gas exchange interface" className="h-auto w-full" />
      <figcaption className="px-3 pb-3 text-xs">Supplementary tissue cutaway · conceptual illustration, not a micrograph · independent review pending.</figcaption>
    </figure>}
    {reference && <section aria-label="Anatomical reference renders" className="space-y-2">
      <h4 className="text-sm font-semibold">Anatomical reference · {reference[1]}</h4>
      <div className="grid gap-3 sm:grid-cols-2">
        {(plate === "auditory" ? ["male"] : ["female", "male"]).map(body => (
          <a key={body} href={"/anatomy/index.html?body=" + body + "&organ=" + reference[0]}
            className="overflow-hidden rounded-lg border text-sm">
            <Image unoptimized src={"/anatomy/" + body + "/" + reference[0] + ".png"}
              alt={reference[1] + " — " + body + " anatomical reference"}
              width={1024} height={630} className="h-auto w-full bg-slate-900 object-contain" />
            <span className="block p-3"><strong className="capitalize">{body} reference</strong><br />
              <span className="underline">Explore interactive 3D anatomy</span></span>
          </a>
        ))}
      </div>
      <p className="text-xs">Atlas surface renders complement the mechanism diagram above; they are not microscopic or sectional views.</p>
    </section>}
    <figcaption className="text-xs">Original MedRig teaching diagram · not to scale · independent scientific review pending.</figcaption>
  </figure>;
}
