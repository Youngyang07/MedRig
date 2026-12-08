"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { EpithelialMicroscopy, epithelialSlides, type EpithelialSlide } from "@/components/ui/EpithelialMicroscopy";

function TissueDiagram({ slide, labels }: { slide: EpithelialSlide; labels: boolean }) {
  const id = useId();
  const heights = Array.from({ length: slide.layers }, (_, row) =>
    slide.layers > 1 && row === slide.layers - 1 ? 12 : slide.height);
  const apical = 164 - heights.reduce((sum, h) => sum + h, 0);
  return <svg role="img" aria-label={slide.name + " tissue schematic"} viewBox="0 0 440 240" className="w-full rounded-xl bg-[#fcf4f4]">
    <defs>
      <linearGradient id={id + "-cell"} x2=".3" y2="1" gradientUnits="objectBoundingBox">
        <stop stopColor="#f4d5df"/><stop offset=".59" stopColor="#eab3c9"/><stop offset="1" stopColor="#cb92b2"/>
      </linearGradient>
      <radialGradient id={id + "-nucleus"} cx="38%" cy="32%" r="70%">
        <stop stopColor="#ac7da5"/><stop offset="1" stopColor="#734772"/>
      </radialGradient>
      <clipPath id={id + "-window"}><rect x="28" y="30" width="384" height="180"/></clipPath>
    </defs>
    <g clipPath={'url(#' + id + '-window)'}>
      <path d="M24 164H416V208H24Z" fill="#edd0ca"/>
      {[0,1,2,3].map(i=><path key={i} d={`M20 ${173+i*9} Q95 ${183+i*9} 162 ${172+i*9} T300 ${173+i*9} T425 ${171+i*9}`}
        fill="none" stroke="#ce9ba2" strokeWidth="1.5"/>)}
      {heights.map((h, row) => {
        const bottom = 164 - heights.slice(0, row).reduce((sum, v) => sum + v, 0);
        return Array.from({ length: 12 }, (_, i) => {
          const x = 15 + i * 38 - (row % 2) * 17, y = bottom - h;
          return <g key={row + "-" + i}>
            <path d={`M${x} ${y+2} Q${x+17} ${y-2} ${x+38} ${y+2} L${x+37} ${bottom} Q${x+18} ${bottom+2} ${x} ${bottom}Z`}
              fill={'url(#' + id + '-cell)'} stroke="#ae7898" strokeWidth="1"/>
            <ellipse cx={x+18} cy={y+h*.61} rx={h<16?8:6} ry={Math.min(h*.22,10)}
              fill={'url(#' + id + '-nucleus)'}/>
          </g>;
        });
      })}
      <path d="M25 165H415" stroke="#754c73" strokeWidth="3"/>
    </g>
    {labels && <g fill="#472a47" fontSize="12">
      <text x="29" y="22">Free / apical surface</text>
      <path d={`M111 29V${apical-3}`} fill="none" stroke="#633960" strokeDasharray="3 3"/>
      <text x="260" y="228">Basement membrane</text><path d="M367 215L396 166" fill="none" stroke="#633960"/>
      <text x="30" y="228">Underlying connective tissue</text>
    </g>}
  </svg>;
}

function RedCellDiagram() {
  const id = useId();
  return <svg viewBox="0 0 440 180" role="img" aria-label="Normal red cell discs and sickle-like shapes, schematic" className="w-full rounded-xl bg-[#fbf0ef]">
    <defs><radialGradient id={id} cx="44%" cy="40%" r="59%">
      <stop stopColor="#ebb3ae"/><stop offset=".28" stopColor="#e6a3a2"/><stop offset=".6" stopColor="#bf5667"/>
      <stop offset=".84" stopColor="#a84058"/><stop offset="1" stopColor="#82354a"/>
    </radialGradient></defs>
    {[65,135,205].map((x,i)=><ellipse key={x} cx={x} cy={75+i%2*30} rx="28" ry="22" fill={'url(#'+id+')'}/>)}
    {[280,360].map(x=><path key={x} d={`M${x-25} 60Q${x+45} 70 ${x+12} 133Q${x+25} 82 ${x-25} 60Z`} fill="#a83d55"/>)}
    <g textAnchor="middle" fontSize="12" fill="#5d2940"><text x="130" y="157">Biconcave red cells</text><text x="330" y="157">Sickle-like forms</text></g>
  </svg>;
}

export default function Histology() {
  const [selected, setSelected] = useState(0);
  const [view, setView] = useState<"slide" | "diagram">("slide");
  const [labels, setLabels] = useState(true);
  const slide = epithelialSlides[selected];
  const button = "rounded-lg border px-3 py-2 text-sm aria-pressed:bg-teal-800 aria-pressed:text-white";
  return <div className="mx-auto max-w-5xl space-y-5 p-5">
    <header className="rounded-2xl bg-slate-900 p-6 text-white">
      <p className="text-xs uppercase tracking-widest text-teal-300">MedRig Histology &amp; Pathology</p>
      <h1 className="text-3xl font-bold">Tissue structure and disease</h1>
      <p className="mt-2 text-sm">Compare microscope images with the labelled tissue schematics.</p>
    </header>
    <section className="space-y-4 rounded-xl border p-4">
      <h2 className="text-xl font-bold">Epithelial architecture</h2>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Epithelium">{epithelialSlides.map((s,i)=>
        <button key={s.file} type="button" className={button} aria-pressed={selected===i} onClick={() => setSelected(i)}>{s.name}</button>)}</div>
      <div role="group" aria-label="Tissue view" className="flex gap-2">{(["slide", "diagram"] as const).map(mode =>
        <button key={mode} type="button" className={button} aria-pressed={view===mode} onClick={() => setView(mode)}>
          {mode === "slide" ? "Micrograph" : "Labelled schematic"}</button>)}</div>
      {view === "slide" ? <EpithelialMicroscopy slide={slide} /> : <>
        <TissueDiagram slide={slide} labels={labels}/>
        <label className="text-sm"><input type="checkbox" checked={labels} onChange={e=>setLabels(e.target.checked)}/> Show labels</label>
      </>}
      <p className="text-sm">{slide.note}</p>
      <Link href="/subjects/anatomy#entry-epithelial-histology" className="text-sm underline">MedRig epithelial histology chapter →</Link>
    </section>
    <section className="space-y-3 rounded-xl border p-4">
      <h2 className="text-xl font-bold">Red cell morphology: normal and sickle-like forms</h2>
      <RedCellDiagram/>
      <p className="text-sm">Morphology is not diagnostic alone. HbS polymerization can alter erythrocyte shape and flexibility.</p>
      <Link href="/cases" className="font-semibold text-teal-700 dark:text-teal-300">Explore the linked learning case →</Link>
      <p><Link href="/subjects/genetics#entry-sickle-variant" className="text-sm underline">MedRig molecular basis of sickling →</Link></p>
    </section>
  </div>;
}
