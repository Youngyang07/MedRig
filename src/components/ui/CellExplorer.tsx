"use client";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { SIMULATIONS, SPECIMENS, STAIN_LABELS, findSpecimen, modelTime, type SpecimenId, type StainId } from "@/lib/cell-models";
import { StudioCanvas } from "@/components/viewer/StudioCanvas";
import { CellScene, type Quality, type SimClock, type SimData } from "@/components/viewer/CellScene";
import { SimChart } from "./SimChart";

const dataCache = new Map<string, Promise<SimData>>();
const loadSimData = (file: string) => { let p = dataCache.get(file); if (!p) { p = fetch(file).then(r => (r.ok ? r.json() : null)).catch(() => null); dataCache.set(file, p); } return p; };

const media = (query: string) => {
  const subscribe = (cb: () => void) => { const m = window.matchMedia(query); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };
  return () => useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
};
const useReducedMotion = media("(prefers-reduced-motion: reduce)");
const useCoarsePointer = media("(pointer: coarse)");
const fmt = (s: number) => `0:${String(Math.floor(s)).padStart(2, "0")}`;

export type CellExplorerProps = {
  initial?: SpecimenId;
  /** Lab mode: fixed specimen, controlled highlight, smaller canvas, no specimen picker. */
  compact?: boolean;
  focus?: string | null;
  cutDefault?: boolean;
  stainOverride?: StainId | null;
};

export function CellExplorer({ initial = "animal", compact = false, focus, cutDefault = false, stainOverride }: CellExplorerProps) {
  const reduced = useReducedMotion(), coarse = useCoarsePointer();
  const [specimenId, setSpecimenId] = useState<SpecimenId>(initial);
  const spec = findSpecimen(specimenId) ?? SPECIMENS[0];
  const sim = SIMULATIONS[specimenId];
  const [selected, setSelected] = useState<string | null>(focus ?? null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [stainPick, setStain] = useState<StainId>("illustrative");
  const [cut, setCut] = useState(cutDefault || initial === "gram");
  const [cutDepth, setCutDepth] = useState(0);
  const [motionPick, setMotion] = useState(true);
  const [tour, setTour] = useState<number | null>(null);
  const [home, setHome] = useState(0);
  const [qualityPick, setQuality] = useState<Quality | null>(null);
  const quality: Quality = qualityPick ?? (coarse ? "fast" : "cinematic");
  // Simulation: the clock lives in a ref read every frame by the scene; React state only mirrors it for the controls.
  const clock = useRef<SimClock>({ t: 0, playing: false, speed: 1 });
  const [simOn, setSimOn] = useState(false), [playing, setPlaying] = useState(false), [simT, setSimT] = useState(0), [speed, setSpeed] = useState(1), [sceneKey, setSceneKey] = useState(0);
  const [photo, setPhoto] = useState(false), [samples, setSamples] = useState(0), [saveRequest, setSaveRequest] = useState(0);
  const motion = motionPick && !reduced && !photo;
  const [simData, setSimData] = useState<{ file: string; data: SimData } | null>(null);
  const modelFile = sim.model?.file;
  useEffect(() => { if (!simOn || !modelFile) return; let live = true; loadSimData(modelFile).then(d => { if (live) setSimData({ file: modelFile, data: d }); }); return () => { live = false; }; }, [simOn, modelFile]);
  const data = simData && simData.file === modelFile ? simData.data : null;
  const simModel = sim.model;
  const modelAt = useMemo(() => (simModel ? (t: number) => modelTime(simModel, t) : undefined), [simModel]);
  const stain = simOn ? "illustrative" : stainOverride ?? (spec.stains.includes(stainPick) ? stainPick : "illustrative");

  // Lab mode: follow the phase's highlighted part.
  const [lastFocus, setLastFocus] = useState(focus);
  if (focus !== lastFocus) { setLastFocus(focus); setSelected(focus ?? null); }

  // Guided tour: advance every few seconds unless the user prefers reduced motion (then it waits for "Next").
  useEffect(() => {
    if (tour === null || reduced) return;
    const t = window.setTimeout(() => setTour(i => (i === null ? null : i + 1 < spec.tour.length ? i + 1 : null)), 5200);
    return () => window.clearTimeout(t);
  }, [tour, reduced, spec.tour.length]);

  useEffect(() => {
    if (!simOn) return;
    let raf = 0, last = performance.now(), shown = -1;
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000), c = clock.current; last = now;
      if (c.playing) { c.t = Math.min(sim.duration, c.t + dt * c.speed); if (c.t >= sim.duration) { c.playing = false; setPlaying(false); } }
      const rounded = Math.round(c.t * 10) / 10; if (rounded !== shown) { shown = rounded; setSimT(rounded); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [simOn, sim.duration]);

  const tourPart = tour === null ? null : spec.tour[tour];
  const active = simOn ? null : tourPart ?? selected;
  const part = spec.parts.find(p => p.id === active) ?? null;
  const names = useMemo(() => Object.fromEntries(spec.parts.map(p => [p.id, p.name])), [spec]);
  const shells = useMemo(() => spec.parts.filter(p => p.shell).map(p => p.id), [spec]);
  const stepIndex = sim.steps.reduce((k, s, i) => (simT >= s.start ? i : k), 0), step = sim.steps[stepIndex];

  const stopSim = () => { clock.current.playing = false; setSimOn(false); setPlaying(false); setSceneKey(k => k + 1); setHome(h => h + 1); };
  const startSim = () => {
    clock.current = { t: 0, playing: !reduced, speed };
    setSimOn(true); setPlaying(!reduced); setSimT(0); setTour(null); setSelected(null); setSceneKey(k => k + 1); setHome(h => h + 1);
    if (specimenId === "gram") setCut(false);
  };
  const play = () => { const c = clock.current; if (c.t >= sim.duration) c.t = 0; c.playing = !c.playing; setPlaying(c.playing); };
  const seek = (t: number) => { clock.current.t = t; setSimT(t); };
  const choose = (id: SpecimenId) => { setPhoto(false); if (simOn) stopSim(); setSpecimenId(id); setSelected(null); setTour(null); setCut(id === "gram"); setCutDepth(0); setHome(h => h + 1); };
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
      <div className="self-start">
        <div className={"relative " + (compact ? "h-[340px] sm:h-[400px]" : "h-[460px] sm:h-[600px]")}>
          <div className="h-full" role="img" aria-label={`Interactive 3D model: ${spec.name}. ${simOn ? "Simulation: " + sim.name + ", " + step.title : part ? "Highlighted: " + part.name : ""}`}>
            <StudioCanvas camera={{ position: [5.5, 3.2, 8.5], fov: 40, near: 0.05, far: 80 }} fallback={<p className="p-6 text-sm">3D needs WebGL 2. The list of parts, their descriptions and the simulation steps are still available.</p>}>
              <CellScene key={sceneKey} specimen={specimenId} selected={active} hovered={simOn ? null : hovered} stain={stain} shells={shells} cut={cut} cutDepth={cutDepth}
                motion={motion} reduced={reduced} home={home} names={names} quality={quality} sim={clock} simActive={simOn} simData={data} modelAt={modelAt}
                photo={photo} onSamples={setSamples} saveRequest={saveRequest} fileName={`MedRig-${specimenId}${simOn ? "-" + sim.name.toLowerCase().replace(/[^a-z]+/g, "-") : ""}.png`}
                onSelect={simOn || photo ? () => {} : select} onHover={simOn || photo ? () => {} : setHovered} />
            </StudioCanvas>
          </div>
          <div className="pointer-events-none absolute left-3 top-3 max-w-[70%] rounded-lg bg-slate-950/75 px-3 py-2 text-xs backdrop-blur">
            <p className="font-bold text-white">{simOn ? sim.name : spec.name}</p>
            <p className="text-slate-300">Real size: {spec.realSize}</p>
            <p className="text-slate-400">{simOn ? (sim.model ? "Model-driven · " + sim.model.library.split(",")[0] : "Illustrative animation · time-compressed") : "Conceptual model · not to scale"}</p>
          </div>
          {photo ? <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-2">
            <span role="status" className="rounded-lg bg-slate-950/85 px-3 py-1.5 text-xs">Path tracing · {samples} sample{samples === 1 ? "" : "s"}{samples < 32 ? " — image sharpens as samples build up" : ""}</span>
            <button type="button" className={btn + " bg-teal-800/90"} onClick={() => setSaveRequest(n => n + 1)}>Save image (PNG)</button>
            <button type="button" className={btn + " bg-slate-950/80"} onClick={() => setPhoto(false)}>Back to live view</button>
          </div> : <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-1.5">
            <button type="button" className={btn + " bg-amber-700/90"} title="Path-trace this view: ray-traced light, translucency and depth of field" onClick={() => { clock.current.playing = false; setPlaying(false); setTour(null); setSamples(0); setPhoto(true); }}>Photoreal render</button>
            <button type="button" className={btn + " bg-teal-800/90"} aria-pressed={simOn} onClick={simOn ? stopSim : startSim}>{simOn ? "Exit simulation" : `▶ Simulate: ${sim.name}`}</button>
            {!simOn && <>
              <button type="button" className={btn + " bg-slate-950/80"} aria-pressed={cut} onClick={() => setCut(c => !c)}>{cut ? "Close cutaway" : "Cut open"}</button>
              {cut && <label className="flex items-center gap-2 rounded-lg bg-slate-950/80 px-2 py-1 text-xs">Depth<input type="range" min={-1.5} max={1.5} step={0.05} value={cutDepth} onChange={e => setCutDepth(+e.target.value)} aria-label="Cutaway depth" /></label>}
              {!stainOverride && spec.stains.length > 1 && <label className="flex items-center gap-1.5 rounded-lg bg-slate-950/80 px-2 py-1 text-xs">Colours
                <select className="rounded bg-slate-800 px-1 py-0.5" value={stain} onChange={e => setStain(e.target.value as StainId)}>{spec.stains.map(s => <option key={s} value={s}>{STAIN_LABELS[s].name}</option>)}</select></label>}
              {!compact && <button type="button" className={btn + " bg-slate-950/80"} aria-pressed={tour !== null} onClick={() => { setSelected(null); setTour(t => t === null ? 0 : null); }}>{tour === null ? "Guided tour" : "Stop tour"}</button>}
              {tour !== null && <button type="button" className={btn + " bg-slate-950/80"} onClick={() => setTour(i => (i === null ? null : i + 1 < spec.tour.length ? i + 1 : null))}>Next stop ›</button>}
              {!reduced && <button type="button" className={btn + " bg-slate-950/80"} aria-pressed={!motionPick} onClick={() => setMotion(m => !m)}>{motionPick ? "Pause motion" : "Resume motion"}</button>}
            </>}
            <label className="flex items-center gap-1.5 rounded-lg bg-slate-950/80 px-2 py-1 text-xs">Render
              <select className="rounded bg-slate-800 px-1 py-0.5" value={quality} onChange={e => setQuality(e.target.value as Quality)}><option value="cinematic">Cinematic</option><option value="fast">Fast</option></select></label>
            <button type="button" className={btn + " bg-slate-950/80"} onClick={() => { select(null); setHome(h => h + 1); }}>Reset view</button>
          </div>}
          {tour !== null && part && !simOn && <p aria-live="polite" className="absolute right-3 top-3 max-w-[16rem] rounded-lg border border-teal-500/50 bg-slate-950/85 p-3 text-xs">
            <span className="font-bold text-teal-200">Tour {tour + 1}/{spec.tour.length}: {part.name}</span><br />{part.role}</p>}
          {simOn && <p aria-live="polite" className="absolute right-3 top-3 max-w-[19rem] rounded-lg border border-teal-500/50 bg-slate-950/85 p-3 text-xs leading-relaxed">
            <span className="font-bold text-teal-200">Step {stepIndex + 1}/{sim.steps.length}: {step.title}</span><br />{step.caption}</p>}
        </div>
        {simOn && <div className="space-y-2 border-t border-slate-800 bg-slate-900/70 p-3" aria-label={`${sim.name} timeline`}>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className={btn} disabled={photo} onClick={play}>{playing ? "Pause" : simT >= sim.duration ? "Replay" : "Play"}</button>
            <button type="button" className={btn} onClick={() => seek(0)}>Restart</button>
            <input type="range" className="min-w-[10rem] flex-1 accent-teal-500" min={0} max={sim.duration} step={0.1} value={simT} onChange={e => seek(+e.target.value)} aria-label="Simulation time" aria-valuetext={`${fmt(simT)} of ${fmt(sim.duration)}: ${step.title}`} />
            <span className="w-20 text-right font-mono text-xs text-slate-300">{fmt(simT)} / {fmt(sim.duration)}</span>
            <label className="flex items-center gap-1 text-xs">Speed<select className="rounded bg-slate-800 px-1 py-0.5" value={speed} onChange={e => { const v = +e.target.value; setSpeed(v); clock.current.speed = v; }}>{[0.5, 1, 2].map(v => <option key={v} value={v}>{v}×</option>)}</select></label>
          </div>
          <ol className="flex flex-wrap gap-1.5">
            {sim.steps.map((s, i) => <li key={s.title}><button type="button" aria-current={i === stepIndex ? "step" : undefined} onClick={() => seek(s.start + 0.01)}
              className="rounded-md border border-slate-700 px-2 py-1 text-xs aria-[current=step]:border-teal-400 aria-[current=step]:bg-teal-900/60 aria-[current=step]:text-white">{i + 1}. {s.title}</button></li>)}
          </ol>
          {sim.model && <SimChart model={sim.model} data={data} t={simT} />}
          <p className="text-[11px] text-slate-400">{sim.timeNote}</p>
          {sim.model ? <details className="text-[11px] text-slate-400"><summary className="cursor-pointer text-slate-300">About the model: {sim.model.library}</summary><p className="mt-1">{sim.model.summary}</p><p className="mt-1">{sim.model.source}</p><p className="mt-1">Model code: <code>models/</code> in the MedRig repository; output in <code>{sim.model.file}</code>.</p></details>
            : <p className="text-[11px] text-slate-500">Choreographed animation: the sequence follows the textbook mechanism; no kinetic model drives its timing.</p>}
        </div>}
      </div>

      <aside className={compact ? "border-t border-slate-800 p-3" : "border-t border-slate-800 p-4 lg:border-l lg:border-t-0"}>
        {part ? <div aria-live="polite" className="rounded-xl bg-slate-900 p-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-teal-300">Selected</p>
          <h3 className="mt-0.5 text-base font-bold text-white">{part.name}</h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-200">{part.role}</p>
          <p className="mt-2 text-xs text-slate-400">Typical real size: <span className="text-slate-200">{part.size}</span></p>
          <button type="button" className="mt-2 text-xs font-semibold text-teal-300 underline" onClick={() => select(null)}>Clear selection</button>
        </div> : <p className="rounded-xl bg-slate-900 p-3 text-sm text-slate-300">{spec.summary} <span className="text-slate-400">{simOn ? "Use the timeline to play, pause or jump to a step." : "Click a structure, or pick one below."}</span></p>}
        {!compact && !simOn && <>
          <h3 className="mb-1.5 mt-4 text-xs font-bold uppercase tracking-wider text-slate-400">Parts</h3>
          <ul className="flex flex-wrap gap-1.5 lg:flex-col lg:flex-nowrap">
            {spec.parts.map(p => <li key={p.id}><button type="button" aria-pressed={active === p.id} onClick={() => select(active === p.id ? null : p.id)} onMouseEnter={() => setHovered(p.id)} onMouseLeave={() => setHovered(null)}
              className="w-full rounded-md px-2 py-1 text-left text-sm hover:bg-slate-800 aria-pressed:bg-teal-800/70 aria-pressed:text-white">{p.name}</button></li>)}
          </ul>
        </>}
        {simOn && !compact && <><h3 className="mb-1.5 mt-4 text-xs font-bold uppercase tracking-wider text-slate-400">{sim.name}</h3>
          <ol className="space-y-2 text-sm">{sim.steps.map((s, i) => <li key={s.title} className={i === stepIndex ? "text-white" : "text-slate-400"}><span className="font-semibold">{i + 1}. {s.title}.</span> {s.caption}</li>)}</ol></>}
        <p className="mt-4 text-[11px] leading-relaxed text-slate-400">{STAIN_LABELS[stain].note} Original MedRig model built from textbook descriptions; shapes are simplified, relative sizes are not to scale and motion is illustrative, not a quantitative simulation. Scientific review pending.</p>
      </aside>
    </div>
  </section>;
}
