"use client";
import {useState} from "react";
import {GENETICS_LABS,cleanDNA,complement,translate,cross,chromosomeGametes,MUTATIONS,type GeneticsLabId} from "@/lib/genetics-labs";

const inputClass="rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm dark:border-slate-600 dark:bg-slate-800";
const action="rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-40";
const tile="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800";
const baseColor: Record<string,string> = {
  A:"bg-emerald-100 text-emerald-950", T:"bg-rose-100 text-rose-950",
  U:"bg-violet-100 text-violet-950", C:"bg-sky-100 text-sky-950", G:"bg-amber-100 text-amber-950",
};
function Strand({label,sequence}:{label:string;sequence:string}){
 return <div className="my-3"><p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-300">{label}</p><div className="flex flex-wrap gap-1">{sequence.split("").map((base,i)=><span key={i} className={"grid h-8 w-7 place-items-center rounded border-b-2 border-black/20 font-mono text-sm font-bold "+(baseColor[base] ?? "")}>{base}</span>)}</div></div>;
}
function Molecular({id}:{id:GeneticsLabId}){
 const [dna,setDNA]=useState("TACCTTAAAATT");
 const [step,setStep]=useState(0);
 const rna=complement(dna,true);
 const peptide=translate(rna);
 const stages=["Original DNA","Separate parental strands","Synthesize complementary strands","Two daughter DNA molecules"];
 return <div className="space-y-3">
  <label className="block text-sm font-semibold">DNA template (3′ → 5′)<input className={inputClass+" mt-1 block w-full"} value={dna} onChange={e=>{setDNA(cleanDNA(e.target.value));setStep(0);}} maxLength={36}/></label>
  <Strand label="Template DNA · 3′ → 5′" sequence={dna}/>
  {id==="dna-structure" && <><Strand label="Complementary DNA · 5′ → 3′" sequence={complement(dna)}/><p className="text-sm">A–T pairs form two hydrogen bonds; G–C pairs form three. GC content: {dna.length?Math.round(dna.replace(/[^GC]/g,"").length/dna.length*100):0}%.</p></>}
  {id==="dna-replication" && <><div className={tile}><p className="font-semibold">{step+1}. {stages[step]}</p><Strand label="Original complementary strand · 5′ → 3′" sequence={complement(dna)}/>{step>=2&&<Strand label="New strand synthesized · 5′ → 3′" sequence={complement(dna)}/>} {step===3&&<><Strand label="New strand copied from second parental strand · 3′ → 5′" sequence={dna}/><p className="text-sm">Each daughter molecule contains one original strand and one new strand.</p></>}</div><div className="flex flex-wrap gap-2"><button className={action} disabled={step===0} onClick={()=>setStep(step-1)}>Previous</button><button className={action} disabled={step===3} onClick={()=>setStep(step+1)}>Next phase</button><button className={inputClass} onClick={()=>setStep(0)}>Reset</button></div><p className="text-xs text-slate-500">Simplified base-pairing model; does not depict leading and lagging strand enzymes.</p></>}
  {id==="gene-expression" && <><Strand label="mRNA · 5′ → 3′" sequence={rna}/><div className={tile}><p className="text-sm font-semibold">Codons</p><p className="font-mono break-all">{rna.match(/.{1,3}/g)?.join(" · ")||"—"}</p><p className="mt-3 text-sm font-semibold">Amino acids (one-letter codes)</p><p className="font-mono">{peptide.map(a=>a==="*"?"STOP":a).join(" — ")||"—"}</p></div><p className="text-xs text-slate-500">Translation starts at the first displayed codon for this reading-frame exercise and stops at the first stop codon. Real initiation requires additional signals.</p></>}
 </div>;
}
function Inheritance(){
 const [a,setA]=useState("Aa"),[b,setB]=useState("Aa");
 const outcomes=cross(a,b);
 return <div className="space-y-4"><div className="grid grid-cols-2 gap-3">{[[a,setA,"Parent 1"],[b,setB,"Parent 2"]].map(([value,set,label],i)=><label key={i} className="text-sm font-semibold">{label as string}<select className={inputClass+" mt-1 block w-full"} value={value as string} onChange={e=>(set as (v:string)=>void)(e.target.value)}>{["AA","Aa","aa"].map(g=><option key={g}>{g}</option>)}</select></label>)}</div>
 <table className="w-full text-center font-mono text-lg"><caption className="mb-2 text-sm">Punnett square</caption><thead><tr><th></th>{b.split("").map((x,i)=><th key={i} scope="col">{x}</th>)}</tr></thead><tbody>{a.split("").map((x,i)=><tr key={i}><th scope="row">{x}</th>{outcomes.slice(i*2,i*2+2).map((g,j)=><td key={j} className="border border-teal-200 bg-teal-50 p-4 text-teal-900 dark:border-teal-800 dark:bg-teal-950 dark:text-teal-100">{g}</td>)}</tr>)}</tbody></table>
 <div className="grid grid-cols-3 gap-2">{["AA","Aa","aa"].map(g=><div key={g} className={tile+" text-center"}><p className="text-sm">{g}</p><strong>{outcomes.filter(x=>x===g).length*25}%</strong></div>)}</div><p className="text-sm">Dominant phenotype: {outcomes.filter(x=>x.includes("A")).length*25}%. Recessive phenotype: {outcomes.filter(x=>x==="aa").length*25}%.</p><p className="text-xs text-slate-500">Illustrative autosomal single-gene cross assuming complete dominance, equal gamete probabilities and full penetrance; not an individual clinical risk estimate.</p></div>;
}
function Mutation(){
 const [index,setIndex]=useState(0);
 const example=MUTATIONS[index];
 return <div className="space-y-3"><label className="block text-sm font-semibold">Mutation type<select className={inputClass+" mt-1 block w-full"} value={index} onChange={e=>setIndex(Number(e.target.value))}>{MUTATIONS.map((m,i)=><option key={m.name} value={i}>{m.name}</option>)}</select></label>
 <Strand label="Reference coding DNA · 5′ → 3′" sequence={MUTATIONS[0].sequence}/><Strand label="Selected coding DNA · 5′ → 3′" sequence={example.sequence}/><div className={tile}><p className="font-mono">{example.sequence.match(/.{1,3}/g)?.join(" · ")}</p><p className="mt-2 font-mono">{translate(example.sequence.replace(/T/g,"U")).map(x=>x==="*"?"STOP":x).join(" — ")}</p><p className="mt-2 text-sm">{example.detail}</p></div><p className="text-xs text-slate-500">Synthetic teaching sequences, not patient variants. Biological effects depend on gene and context.</p></div>;
}
function Chromosomes(){
 const [mode,setMode]=useState<"normal"|"I"|"II">("normal");
 const [fertilized,setFertilized]=useState(false);
 const counts=chromosomeGametes(mode);
 return <div className="space-y-3"><label className="block text-sm font-semibold">Chromosome 21 segregation<select className={inputClass+" mt-1 block w-full"} value={mode} onChange={e=>{setMode(e.target.value as typeof mode);setFertilized(false);}}><option value="normal">Normal meiosis</option><option value="I">Meiosis I nondisjunction</option><option value="II">Meiosis II nondisjunction</option></select></label><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{counts.map((n,i)=><div key={i} className={tile+" text-center"}><p className="text-xs">{fertilized?"Zygote":"Gamete"} {i+1}</p><div className="my-3 flex min-h-12 justify-center gap-1">{Array.from({length:n+(fertilized?1:0)},(_,j)=><span key={j} className="inline-block h-12 w-3 rounded-full bg-indigo-500" aria-hidden="true"/>)}</div><strong className="text-sm">{n+(fertilized?1:0)} copies</strong>{fertilized&&<p className="text-xs">{n===2?"Trisomy 21":n===0?"Monosomy 21":"Typical copy number"}</p>}</div>)}</div><button className={action} onClick={()=>setFertilized(!fertilized)}>{fertilized?"Return to gametes":"Add a normal gamete to each"}</button><p className="text-sm">{mode==="I"?"Homologous chromosomes fail to separate.":mode==="II"?"Sister chromatids fail to separate in one daughter cell.":"Homologues and sister chromatids separate normally."}</p><p className="text-xs text-slate-500">Schematic of four theoretical products; these are not population probabilities or a diagnostic tool.</p></div>;
}
export function GeneticsLab({topic,initialLab}:{topic:string;initialLab?:string}){
 const labs=GENETICS_LABS.filter(l=>l.topic===topic);
 const [selected,setSelected]=useState<GeneticsLabId|null>(null);
 const lab=labs.find(l=>l.id===selected)||labs.find(l=>l.id===initialLab)||labs[0];
 if(!lab)return null;
 return <section aria-label="Genetics simulations" className="rounded-2xl border border-teal-200 bg-white p-4 shadow-sm dark:border-teal-800 dark:bg-slate-900 sm:p-5"><p className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">Interactive genetics lab</p><h2 className="mt-1 text-xl font-bold">{lab.name}</h2><p className="mb-4 text-sm text-slate-600 dark:text-slate-300">{lab.description}</p><div className="mb-4 flex flex-wrap gap-2" aria-label="Choose simulation">{labs.map(l=><button key={l.id} type="button" aria-pressed={l.id===lab.id} className={l.id===lab.id?action:inputClass} onClick={()=>setSelected(l.id)}>{l.name}</button>)}</div>{lab.id==="punnett-square"?<Inheritance/>:lab.id==="mutation-types"?<Mutation/>:lab.id==="trisomy-21"?<Chromosomes/>:<Molecular key={lab.id} id={lab.id}/>}</section>;
}
