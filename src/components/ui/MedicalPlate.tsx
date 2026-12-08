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
    {reference && <a href={"/anatomy/index.html?body=male&organ=" + reference[0]}
      className="flex items-center gap-3 rounded-lg border p-2 text-sm">
      <Image unoptimized src={"/reference/organs/male/" + reference[0] + ".png"} alt="" width={1024} height={630}
        className="h-16 w-28 rounded bg-slate-900 object-contain" />
      <span><strong>{reference[1]}</strong><br /><span className="underline">Explore the 3D anatomy</span></span>
    </a>}
    <figcaption className="text-xs">Original MedRig teaching diagram · not to scale · independent scientific review pending.</figcaption>
  </figure>;
}
