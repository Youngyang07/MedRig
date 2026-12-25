"use client";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { SPECIMENS, STAIN_LABELS, findSpecimen, type SpecimenId, type StainId } from "@/lib/cell-models";
import { StudioCanvas } from "@/components/viewer/StudioCanvas";
import { CellScene } from "@/components/viewer/CellScene";

const motionQuery = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (cb: () => void) => { const m = window.matchMedia(motionQuery); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };
const useReducedMotion = () => useSyncExternalStore(subscribeMotion, () => window.matchMedia(motionQuery).matches, () => false);

export type CellExplorerProps = {
  initial?: SpecimenId;
  /** Lab mode: fixed specimen, controlled highlight, smaller canvas, no specimen picker. */
  compact?: boolean;
  focus?: string | null;
  cutDefault?: boolean;
  stainOverride?: StainId | null;
};

export function CellExplorer({ initial = "animal", compact = false, focus, cutDefault = false, stainOverride }: CellExplorerProps) {
  const reduced = useReducedMotion();
  const [specimenId, setSpecimenId] = useState<SpecimenId>(initial);
  const spec = findSpecimen(specimenId) ?? SPECIMENS[0];
  const [selected, setSelected] = useState<string | null>(focus ?? null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [stainPick, setStain] = useState<StainId>("illustrative");
  const [cut, setCut] = useState(cutDefault || initial === "gram");
  const [cutDepth, setCutDepth] = useState(0);
  const [motionPick, setMotion] = useState(true);
  const [tour, setTour] = useState<number | null>(null);
  const [home, setHome] = useState(0);
  const motion = motionPick && !reduced;
  const stain = stainOverride ?? (spec.stains.includes(stainPick) ? stainPick : "illustrative");

  // Lab mode: follow the phase's highlighted part.
  const [lastFocus, setLastFocus] = useState(focus);
  if (focus !== lastFocus) { setLastFocus(focus); setSelected(focus ?? null); }

  // Guided tour: advance every few seconds unless the user prefers reduced motion (then it waits for "Next").
  useEffect(() => {
    if (tour === null || reduced) return;
    const t = window.setTimeout(() => setTour(i => (i === null ? null : i + 1 < spec.tour.length ? i + 1 : null)), 5200);
    return () => window.clearTimeout(t);
  }, [tour, reduced, spec.tour.length]);
  const tourPart = tour === null ? null : spec.tour[tour];
  const active = tourPart ?? selected;
  const part = spec.parts.find(p => p.id === active) ?? null;
  const names = useMemo(() => Object.fromEntries(spec.parts.map(p => [p.id, p.name])), [spec]);
  const shells = useMemo(() => spec.parts.filter(p => p.shell).map(p => p.id), [spec]);

  const choose = (id: SpecimenId) => { setSpecimenId(id); setSelected(null); setTour(null); setCut(id === "gram"); setCutDepth(0); setHome(h => h + 1); };
  const select = (id: string | null) => { setTour(null); setSelected(id); };
  const groups = ["Eukaryotic cells", "Bacteria", "Viruses"] as const;
  const btn = "rounded-lg border border-slate-600 px-2.5 py-1.5 text-xs font-semibold hover:bg-slate-800 aria-pressed:bg-teal-700 aria-pressed:border-teal-500";

  return <section aria-label={`${spec.name} 3D explorer`} className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 text-slate-100">
    {!compact && <nav aria-label="Choose a cell or microbe" className="flex flex-wrap gap-x-5 gap-y-2 border-b border-slate-800 p-3">
      {groups.map(g => <div key={g} className="flex flex-wrap items-center gap-1.5"><span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-teal-300">{g}</span>
        {SPECIMENS.filter(s => s.group === g).map(s => <button key={s.id} type="button" aria-pressed={s.id === specimenId} onClick={() => choose(s.id)} className={btn}>{s.name}</button>)}
      </div>)}
    </nav>}
    <div className={compact ? "grid" : "grid lg:grid-cols-[minmax(0,1fr)_300px]"}>
      <div className={"relative self-start " + (compact ? "h-[340px] sm:h-[400px]" : "h-[460px] sm:h-[600px]")}>
        <div className="h-full" role="img" aria-label={`Interactive 3D model: ${spec.name}. ${part ? "Highlighted: " + part.name : ""}`}>
          <StudioCanvas camera={{ position: [5.5, 3.2, 8.5], fov: 40, near: 0.05, far: 80 }} fallback={<p className="p-6 text-sm">3D needs WebGL 2. The list of parts and their descriptions are still available.</p>}>
            <CellScene specimen={specimenId} selected={active} hovered={hovered} stain={stain} shells={shells} cut={cut} cutDepth={cutDepth}
              motion={motion} reduced={reduced} home={home} names={names} onSelect={select} onHover={setHovered} />
          </StudioCanvas>
        </div>
        <div className="pointer-events-none absolute left-3 top-3 max-w-[70%] rounded-lg bg-slate-950/75 px-3 py-2 text-xs backdrop-blur">
          <p className="font-bold text-white">{spec.name}</p>
          <p className="text-slate-300">Real size: {spec.realSize}</p>
          <p className="text-slate-400">Conceptual model · not to scale</p>
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-1.5">
          <button type="button" className={btn + " bg-slate-950/80"} aria-pressed={cut} onClick={() => setCut(c => !c)}>{cut ? "Close cutaway" : "Cut open"}</button>
          {cut && <label className="flex items-center gap-2 rounded-lg bg-slate-950/80 px-2 py-1 text-xs">Depth<input type="range" min={-1.5} max={1.5} step={0.05} value={cutDepth} onChange={e => setCutDepth(+e.target.value)} aria-label="Cutaway depth" /></label>}
          {!stainOverride && spec.stains.length > 1 && <label className="flex items-center gap-1.5 rounded-lg bg-slate-950/80 px-2 py-1 text-xs">Colours
            <select className="rounded bg-slate-800 px-1 py-0.5" value={stain} onChange={e => setStain(e.target.value as StainId)}>{spec.stains.map(s => <option key={s} value={s}>{STAIN_LABELS[s].name}</option>)}</select></label>}
          {!compact && <button type="button" className={btn + " bg-slate-950/80"} aria-pressed={tour !== null} onClick={() => { setSelected(null); setTour(t => t === null ? 0 : null); }}>{tour === null ? "Guided tour" : "Stop tour"}</button>}
          {tour !== null && <button type="button" className={btn + " bg-slate-950/80"} onClick={() => setTour(i => (i === null ? null : i + 1 < spec.tour.length ? i + 1 : null))}>Next stop ›</button>}
          {!reduced && <button type="button" className={btn + " bg-slate-950/80"} aria-pressed={!motionPick} onClick={() => setMotion(m => !m)}>{motionPick ? "Pause motion" : "Resume motion"}</button>}
          <button type="button" className={btn + " bg-slate-950/80"} onClick={() => { select(null); setHome(h => h + 1); }}>Reset view</button>
        </div>
        {tour !== null && part && <p aria-live="polite" className="absolute right-3 top-3 max-w-[16rem] rounded-lg border border-teal-500/50 bg-slate-950/85 p-3 text-xs">
          <span className="font-bold text-teal-200">Tour {tour + 1}/{spec.tour.length}: {part.name}</span><br />{part.role}</p>}
      </div>

      <aside className={compact ? "border-t border-slate-800 p-3" : "border-t border-slate-800 p-4 lg:border-l lg:border-t-0"}>
        {part ? <div aria-live="polite" className="rounded-xl bg-slate-900 p-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-teal-300">Selected</p>
          <h3 className="mt-0.5 text-base font-bold text-white">{part.name}</h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-200">{part.role}</p>
          <p className="mt-2 text-xs text-slate-400">Typical real size: <span className="text-slate-200">{part.size}</span></p>
          <button type="button" className="mt-2 text-xs font-semibold text-teal-300 underline" onClick={() => select(null)}>Clear selection</button>
        </div> : <p className="rounded-xl bg-slate-900 p-3 text-sm text-slate-300">{spec.summary} <span className="text-slate-400">Click a structure, or pick one below.</span></p>}
        {!compact && <>
          <h3 className="mb-1.5 mt-4 text-xs font-bold uppercase tracking-wider text-slate-400">Parts</h3>
          <ul className="flex flex-wrap gap-1.5 lg:flex-col lg:flex-nowrap">
            {spec.parts.map(p => <li key={p.id}><button type="button" aria-pressed={active === p.id} onClick={() => select(active === p.id ? null : p.id)} onMouseEnter={() => setHovered(p.id)} onMouseLeave={() => setHovered(null)}
              className="w-full rounded-md px-2 py-1 text-left text-sm hover:bg-slate-800 aria-pressed:bg-teal-800/70 aria-pressed:text-white">{p.name}</button></li>)}
          </ul>
        </>}
        <p className="mt-4 text-[11px] leading-relaxed text-slate-400">{STAIN_LABELS[stain].note} Original MedRig model built from textbook descriptions; shapes are simplified, relative sizes are not to scale and motion is illustrative. Scientific review pending.</p>
      </aside>
    </div>
  </section>;
}
