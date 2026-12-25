"use client";
import type { ChartSpec, SimModel } from "@/lib/cell-models";
import { modelTime } from "@/lib/cell-models";
import { sample, type SimData } from "@/components/viewer/CellScene";

type Props = { model: SimModel; data: SimData; t: number };

const fmt = (v: number, unit: string) => unit === "per mL" ? v.toExponential(1).replace("e+", "×10^") : unit === "fraction" ? `${Math.round(v * 100)}%` : unit === "state" ? (v >= 0.5 ? "run" : "tumble") : v.toFixed(2) + " " + unit;

/** Live chart of the model behind a simulation, with a cursor at the current model time. */
export function SimChart({ model, data, t }: Props) {
  const spec: ChartSpec = model.charts.find(c => t >= c.from && t <= c.to) ?? model.charts[model.charts.length - 1];
  const set = (spec.dataset ? (data as Record<string, Record<string, number[]> | undefined> | null)?.[spec.dataset] : data?.series) ?? null;
  const W = 520, H = 150, pad = { l: 46, r: 10, t: 10, b: 24 };
  if (!set?.t) return <p className="text-xs text-slate-400">Loading model output…</p>;
  const xs = set.t, x0 = modelTime(model, spec.from), x1 = modelTime(model, spec.to);
  const inRange = xs.map((x, i) => [x, i] as const).filter(([x]) => x >= x0 - 1e-9 && x <= x1 + 1e-9);
  const vals = spec.series.flatMap(s => inRange.map(([, i]) => set[s.key]?.[i] ?? 0)).filter(v => !spec.log || v > 0);
  let y0 = Math.min(...vals), y1 = Math.max(...vals);
  if (spec.log) { y0 = Math.log10(Math.max(y0, 1)); y1 = Math.log10(y1); } else { y0 = Math.min(0, y0); if (spec.yUnit === "state") { y0 = 0; y1 = 1; } }
  const X = (x: number) => pad.l + ((x - x0) / (x1 - x0 || 1)) * (W - pad.l - pad.r);
  const Y = (v: number) => { const y = spec.log ? Math.log10(Math.max(v, 1)) : v; return H - pad.b - ((y - y0) / (y1 - y0 || 1)) * (H - pad.t - pad.b); };
  const step = Math.max(1, Math.floor(inRange.length / 400));
  const now = modelTime(model, t), cx = X(Math.min(x1, Math.max(x0, now)));
  const xUnit = spec.xUnit, label = (v: number) => spec.log ? `10^${Math.round(v)}` : spec.yUnit === "fraction" ? `${Math.round(v * 100)}%` : String(+v.toFixed(1));
  const xLabel = (v: number) => xUnit === "s" && x1 > 120 ? `${Math.round(v / 60)} min` : `${Math.round(v)} ${xUnit}`;
  return <figure className="rounded-lg border border-slate-800 bg-slate-950/70 p-2" aria-label={`${spec.title}, ${model.library}`}>
    <figcaption className="mb-1 flex flex-wrap items-baseline justify-between gap-2 text-[11px] text-slate-300">
      <span className="font-semibold text-teal-200">Model · {spec.title}</span>
      <span className="font-mono">{xLabel(now)} · {spec.series.map(s => `${s.label}: ${fmt(spec.yUnit === "state" ? stepish(xs, set[s.key] ?? [], now) : sample(xs, set[s.key] ?? [], now), spec.yUnit)}`).join(" · ")}</span>
    </figcaption>
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`${spec.title} against time`}>
      {[0, 0.5, 1].map(f => { const v = y0 + (y1 - y0) * f, y = H - pad.b - f * (H - pad.t - pad.b); return <g key={f}><line x1={pad.l} x2={W - pad.r} y1={y} y2={y} stroke="#1e293b" /><text x={pad.l - 4} y={y + 3} textAnchor="end" fontSize="9" fill="#94a3b8">{label(v)}</text></g>; })}
      {[0, 0.5, 1].map(f => { const v = x0 + (x1 - x0) * f; return <text key={f} x={X(v)} y={H - 8} textAnchor={f === 0 ? "start" : f === 1 ? "end" : "middle"} fontSize="9" fill="#94a3b8">{xLabel(v)}</text>; })}
      {spec.series.map(s => { const ys = set[s.key] ?? []; const pts = inRange.filter((_, k) => k % step === 0).map(([x, i]) => `${X(x).toFixed(1)},${Y(ys[i]).toFixed(1)}`); return <polyline key={s.key} points={pts.join(" ")} fill="none" stroke={s.colour} strokeWidth={1.6} strokeLinejoin="round" />; })}
      <line x1={cx} x2={cx} y1={pad.t} y2={H - pad.b} stroke="#f8fafc" strokeDasharray="3 3" strokeWidth={1} />
    </svg>
    <div className="mt-1 flex flex-wrap gap-3 text-[11px] text-slate-300">{spec.series.map(s => <span key={s.key} className="flex items-center gap-1"><i className="inline-block h-0.5 w-4" style={{ background: s.colour }} />{s.label}</span>)}</div>
  </figure>;
}
function stepish(xs: number[], ys: number[], x: number) { let k = 0; while (k + 1 < xs.length && xs[k + 1] <= x) k++; return ys[k] ?? 0; }
