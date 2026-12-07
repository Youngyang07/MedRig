"use client";
import {useState} from "react";
import Link from "next/link";
import {findDataLab,type DataLab as LabDefinition} from "@/lib/data-labs";
import {genotype,diagnostic,risk,oxygen,signal,measurements} from "@/lib/data-models";
type Row={name:string;value:number|null;unit:string;bar:number};
function results(id:string,v:number[]):Row[]{
 const [a,b,c]=v;
 const row=(name:string,value:number|null,unit:string,bar:number):Row=>({name,value,unit,bar:Math.max(0,Math.min(100,bar))});
 if(id==="population-frequency")return genotype(a/100).map((n,i)=>row(["AA","Aa","aa"][i],n*100,"%",n*100));
 if(id==="diagnostic-values"){const d=diagnostic(a/100,b/100,c/100);return [row("True positives",d.tp,"",d.tp/10),row("False negatives",d.fn,"",d.fn/10),row("False positives",d.fp,"",d.fp/10),row("True negatives",d.tn,"",d.tn/10),row("Positive predictive value",d.ppv===null?null:d.ppv*100,"%",(d.ppv??0)*100),row("Negative predictive value",d.npv===null?null:d.npv*100,"%",(d.npv??0)*100)]}
 if(id==="risk-comparison"){const r=risk(a/100,b/100);return [row("Reference risk",a,"%",a),row("Comparison risk",b,"%",b),row("Absolute risk reduction",r.difference*100," percentage points",Math.abs(r.difference)*100),row("Risk ratio",r.ratio,"",0)]}
 if(id==="oxygen-capacity"){const n=oxygen(a/100,b/100)*100;return [row("Relative Hb amount",a,"%",a),row("Occupied fraction",b,"%",b),row("Relative bound oxygen",n,"%",n)]}
 if(id==="signal-calibration"){const s=signal(a,b,c);return [row("Background",c," units",c/550*100),row("Input-dependent signal",a*b," units",a*b/550*100),row("Total signal",s," units",s/550*100)]}
 const m=measurements(a,b);return [...m.values.map((x,i)=>row("Observation "+(i+1),x," units",x/140*100)),row("Mean",m.mean," units",0),row("Bias",m.bias," units",0),row("Sample standard deviation",m.sd," units",0)]
}
function ResponsePlot({lab, values, rows}: {lab:LabDefinition; values:number[]; rows:Row[]}) {
  const [input, setInput] = useState(0);
  const [output, setOutput] = useState(0);
  const control = lab.controls[input];
  const result = rows[output];
  const samples = Array.from({length:65}, (_, i) => {
    const x = control.min + (control.max - control.min) * i / 64;
    return results(lab.id, values.map((value, j) => j === input ? x : value))[output].value;
  });
  const valid = samples.filter((n): n is number => n !== null && Number.isFinite(n));
  const low = Math.min(0, ...valid);
  const high = Math.max(low + 1, ...valid);
  const y = (v:number) => 126 - 106 * (v - low) / (high - low);
  const x = (v:number) => 55 + 290 * (v - control.min) / (control.max - control.min);
  const line = samples.map((n,i) => n === null ? "" :
    (i === 0 || samples[i-1] === null ? "M" : "L") + (55 + 290 * i / 64) + " " + y(n)).join(" ");
  const title = result.name + " versus " + control.label;
  return <figure className="rounded-xl border bg-slate-50 p-4 dark:bg-slate-900">
    <figcaption className="font-semibold">Model response</figcaption>
    <div className="my-3 grid gap-3 text-xs sm:grid-cols-2">
      <label>Vary input<select className="block w-full rounded border bg-white p-1 text-slate-900" value={input} onChange={e=>setInput(Number(e.target.value))}>
        {lab.controls.map((c,i)=><option key={c.label} value={i}>{c.label}</option>)}
      </select></label>
      <label>Plot output<select className="block w-full rounded border bg-white p-1 text-slate-900" value={output} onChange={e=>setOutput(Number(e.target.value))}>
        {rows.map((r,i)=><option key={r.name} value={i}>{r.name}</option>)}
      </select></label>
    </div>
    {valid.length ? <svg role="img" aria-label={title} viewBox="0 0 370 166" className="mx-auto max-h-64 w-full">
      <text x="55" y="13" fontSize="10" fill="currentColor">{result.name}{result.unit && " (" + result.unit.trim() + ")"}</text>
      {[low,(low+high)/2,high].map(v=><g key={v}><path d={`M55 ${y(v)}H345`} stroke="currentColor" opacity=".18"/>
        <text x="49" y={y(v)+3} textAnchor="end" fontSize="9" fill="currentColor">{Number(v.toFixed(2))}</text></g>)}
      <path d={line} fill="none" stroke="#168478" strokeWidth="2.7"/>
      {result.value !== null && <circle cx={x(values[input])} cy={y(result.value)} r="4" fill="#b85d21" stroke="white"/>}
      <g fill="currentColor" fontSize="10"><text x="55" y="140">{control.min}</text><text x="345" y="140" textAnchor="end">{control.max}</text>
        <text x="200" y="160" textAnchor="middle">{control.label}{control.suffix && " (" + control.suffix.trim() + ")"}</text></g>
    </svg> : <p className="text-sm">This output is undefined across the selected range.</p>}
    <p className="text-xs">At {control.label} = {values[input]}{control.suffix}, {result.name.toLowerCase()} = {result.value === null ? "undefined" : Number(result.value.toFixed(2)) + result.unit}.</p>
  </figure>;
}
export function ScientificDataLab({id}:{id:string}){const lab=findDataLab(id);if(!lab)return null;return <DataLab key={id} id={id}/>}
function DataLab({id}:{id:string}){const lab=findDataLab(id)!;const [values,setValues]=useState(lab.controls.map(c=>c.initial));const rows=results(id,values);
function exportData(){const lines=["MedRig synthetic teaching data",lab.name,"Input,Value",...lab.controls.map((c,i)=>c.label+","+values[i]),"Output,Value,Unit",...rows.map(r=>[r.name,r.value??"undefined",r.unit.trim()].join(","))];const url=URL.createObjectURL(new Blob([lines.join("\n")],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="medrig-"+id+".csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
return <section aria-label={lab.name} className="space-y-4 rounded-2xl border border-teal-200 p-5 dark:border-teal-800"><header><p className="text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-teal-300">MedRig Scientific Data Lab</p><h2 className="text-xl font-bold">{lab.name}</h2><p className="mt-1 text-sm">{lab.objective}</p></header><p className="rounded-lg bg-slate-100 p-3 text-sm dark:bg-slate-800">{lab.assumptions}</p><div className="grid gap-4 sm:grid-cols-2">{lab.controls.map((c,i)=><label key={c.label} className="block rounded-lg border p-3 text-sm"><span className="font-semibold">{c.label}: {values[i]}{c.suffix}</span><input type="range" className="mt-3 block w-full accent-teal-600" min={c.min} max={c.max} step={c.step} value={values[i]} onChange={e=>setValues(v=>v.map((x,j)=>j===i?Number(e.target.value):x))}/></label>)}</div><p className="rounded-lg bg-teal-50 p-3 font-medium text-teal-950 dark:bg-teal-950 dark:text-teal-100">{lab.formula}</p><ResponsePlot lab={lab} values={values} rows={rows}/><div className="space-y-3" aria-label="Calculated results">{rows.map(r=><div key={r.name}><div className="flex justify-between gap-2 text-sm"><span>{r.name}</span><strong className="tabular-nums">{r.value===null?"Undefined":Number(r.value.toFixed(2))+r.unit}</strong></div>{r.bar>0&&<div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-full rounded-full bg-teal-600" style={{width:r.bar+"%"}}/></div>}</div>)}</div><div className="flex flex-wrap gap-2"><button type="button" className="rounded-lg border px-3 py-2 text-sm" onClick={()=>setValues(lab.controls.map(c=>c.initial))}>Reset</button><button type="button" className="rounded-lg bg-teal-700 px-3 py-2 text-sm font-semibold text-white" onClick={exportData}>Export synthetic data (CSV)</button><Link className="rounded-lg border px-3 py-2 text-sm" href={"/subjects/"+lab.subject+"#entry-"+lab.entry}>Read MedRig lesson</Link></div><p className="text-xs text-slate-500 dark:text-slate-400">Evidence record: {lab.source} Educational draft; not clinical or laboratory guidance.</p></section>}
