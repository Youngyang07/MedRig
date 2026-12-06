"use client";
import {useState} from "react";
import dynamic from "next/dynamic";
const BioScene=dynamic(()=>import("@/components/viewer/BioScene").then(m=>m.BioScene),{ssr:false,loading:()=> <p role="status">Loading 3D lab…</p>});
import {BIOCHEMISTRY_LABS,GLYCOLYSIS,TCA,velocity,saturation,atpEstimate,type BioLabId} from "@/lib/biochemistry-labs";
const button="rounded-lg bg-teal-700 px-3 py-2 text-sm font-semibold text-white disabled:opacity-40";
const secondary="rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-600";
const card="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800";
function Slider({label,value,min,max,step=1,onChange}:{label:string;value:number;min:number;max:number;step?:number;onChange:(n:number)=>void}){
return <label className="block text-sm font-semibold">{label}: {value}<input className="mt-2 block w-full accent-teal-600" type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))}/></label>;
}
function Metrics({values}:{values:Record<string,number|string>}){
return <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{Object.entries(values).map(([label,value])=><div key={label} className={card}><p className="text-xs text-slate-500 dark:text-slate-300">{label}</p><strong className="text-xl">{value}</strong></div>)}</div>;
}
function Steps({labels,step,setStep}:{labels:readonly string[];step:number;setStep:(n:number)=>void}){
return <><div className="flex flex-wrap gap-2">{labels.map((label,i)=><button key={label} className={i===step?button:secondary} aria-pressed={i===step} onClick={()=>setStep(i)}>{i+1}. {label}</button>)}</div><div className="flex gap-2"><button className={secondary} disabled={step===0} onClick={()=>setStep(step-1)}>Previous</button><button className={button} disabled={step===labels.length-1} onClick={()=>setStep(step+1)}>Next phase</button><button className={secondary} onClick={()=>setStep(0)}>Reset</button></div></>;
}
function Pathway({id}:{id:BioLabId}){
const [step,setStep]=useState(0),[amount,setAmount]=useState(1);
const gly=id==="glycolysis";
const stages=gly?GLYCOLYSIS:TCA;
const stage=stages[step];
const metrics: Record<string, number|string> = gly?{"Net ATP":GLYCOLYSIS[step].atp*amount,"NADH":GLYCOLYSIS[step].nadh*amount,"Pyruvate":GLYCOLYSIS[step].pyruvate*amount}:{"NADH":TCA[step].nadh*amount,"FADH₂":TCA[step].fadh*amount,"GTP":TCA[step].gtp*amount,"CO₂":TCA[step].co2*amount};
return <div className="space-y-4"><BioScene id={id} phase={step} amount={amount}/><Slider label={gly?"Glucose molecules":"Acetyl-CoA molecules"} value={amount} min={1} max={5} onChange={setAmount}/><div className="flex flex-wrap items-center gap-2">{stages.map((s,i)=><span key={s.label} className={"rounded-lg px-3 py-2 text-xs "+(i===step?"bg-teal-700 text-white":"bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-200")}>{s.label}{i<stages.length-1?" →":""}</span>)}</div><p className={card}>{stage.detail}</p><Metrics values={metrics}/><Steps labels={stages.map(s=>s.label)} step={step} setStep={setStep}/><p className="text-xs text-slate-500">Simplified cumulative stoichiometry, not a kinetic model. {gly?"NADH reoxidation and pyruvate fate depend on metabolic conditions.":"One cycle per acetyl-CoA; oxaloacetate is regenerated."}</p></div>;
}
function ETC(){
const [n,setN]=useState(10),[f,setF]=useState(2),[coupling,setCoupling]=useState(100);
return <div className="space-y-4"><BioScene id="oxidative-phosphorylation" activity={coupling/100*(n+f)/20}/><Slider label="NADH equivalents" value={n} min={0} max={12} onChange={setN}/><Slider label="FADH₂ equivalents" value={f} min={0} max={8} onChange={setF}/><Slider label="Illustrative coupling (%)" value={coupling} min={0} max={100} step={5} onChange={setCoupling}/><div className="flex flex-wrap gap-2 text-sm">{["NADH → I","FADH₂ → II","Q → III","Cytochrome c → IV","O₂ → H₂O","H⁺ gradient → ATP synthase"].map(x=><span key={x} className={card}>{x}</span>)}</div><Metrics values={{"Estimated ATP":atpEstimate(n,f,coupling/100).toFixed(1),"Coupling":coupling+"%"}}/><div className="h-4 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-full bg-teal-600" style={{width:coupling+"%"}}/></div><p className="text-sm">Complexes I, III and IV pump protons; complex II does not. Oxygen is the terminal electron acceptor. Uncoupling dissipates the gradient.</p><p className="text-xs text-slate-500">Approximate 2.5 ATP per NADH and 1.5 per FADH₂ at full coupling. The coupling slider is illustrative, not a quantitative mitochondrial model.</p></div>;
}
function Curve({fn,maxX,maxY,xLabel,yLabel,x}:{fn:(n:number)=>number;maxX:number;maxY:number;xLabel:string;yLabel:string;x:number}){
const px=(n:number)=>42+300*n/maxX,py=(n:number)=>180-145*n/maxY;
const points=Array.from({length:101},(_,i)=>{const n=i*maxX/100;return px(n)+","+py(fn(n));}).join(" ");
return <svg viewBox="0 0 370 220" className="w-full max-w-xl text-slate-500" role="img" aria-label={yLabel+" versus "+xLabel}><path d="M42 35V180H342" fill="none" stroke="currentColor"/><text x="5" y="30" fontSize="11" fill="currentColor">{yLabel}</text><text x="150" y="210" fontSize="11" fill="currentColor">{xLabel}</text><text x="25" y="42" fontSize="10" fill="currentColor">{maxY}</text><text x="330" y="195" fontSize="10" fill="currentColor">{maxX}</text><text x="27" y="193" fontSize="10" fill="currentColor">0</text><polyline points={points} fill="none" stroke="#0d9488" strokeWidth="3"/><circle cx={px(x)} cy={py(fn(x))} r="5" fill="#f59e0b"/></svg>;
}
function Enzyme({inhibition}:{inhibition:boolean}){
const [s,setS]=useState(5),[km,setKm]=useState(3),[vmax,setVmax]=useState(100),[ratio,setRatio]=useState(1),[mode,setMode]=useState("competitive");
const fn=(n:number)=>velocity(n,km,vmax,inhibition?mode:"none",ratio);
return <div className="space-y-4"><BioScene id={inhibition?"enzyme-inhibition":"enzyme-kinetics"} amount={Math.min(18,Math.round(s/2))} activity={fn(s)/100} mode={inhibition&&ratio>0?mode:"none"}/><Slider label="Substrate (mM)" value={s} min={0} max={30} onChange={setS}/><Slider label="Km (mM)" value={km} min={1} max={10} onChange={setKm}/><Slider label="Vmax (relative units)" value={vmax} min={10} max={100} step={5} onChange={setVmax}/>{inhibition&&<><label className="block text-sm">Inhibition type<select className={secondary+" ml-2"} value={mode} onChange={e=>setMode(e.target.value)}><option value="none">None</option><option value="competitive">Competitive</option><option value="noncompetitive">Pure noncompetitive</option></select></label><Slider label="Inhibitor / Ki" value={ratio} min={0} max={5} step={0.5} onChange={setRatio}/></>}<Curve fn={fn} maxX={30} maxY={100} xLabel="Substrate (mM)" yLabel="Velocity" x={s}/><Metrics values={{"Reaction velocity":fn(s).toFixed(2),"Apparent Km":(km*(inhibition&&mode==="competitive"?1+ratio:1)).toFixed(1),"Apparent Vmax":(vmax/(inhibition&&mode==="noncompetitive"?1+ratio:1)).toFixed(1)}}/><p className="text-sm">Competitive inhibition increases apparent Km; pure noncompetitive inhibition lowers Vmax without changing Km. The model assumes steady-state Michaelis–Menten kinetics. Irreversible inhibition is not modeled.</p></div>;
}
function Haemoglobin(){
const [p,setP]=useState(40),[p50,setP50]=useState(26.6);const fn=(n:number)=>saturation(n,p50);
return <div className="space-y-4"><BioScene id="haemoglobin" activity={fn(p)/100}/><Slider label="PO₂ (mmHg)" value={p} min={0} max={100} onChange={setP}/><Slider label="P50 (mmHg)" value={p50} min={18} max={40} step={0.2} onChange={setP50}/><Curve fn={fn} maxX={100} maxY={100} xLabel="PO₂ (mmHg)" yLabel="Saturation %" x={p}/><Metrics values={{"Estimated saturation":fn(p).toFixed(1)+"%","P50":p50+" mmHg"}}/><p className="text-sm">Higher P50 shifts the curve right (lower affinity), facilitating oxygen unloading. Lower P50 shifts it left. This is a simplified Hill equation with coefficient 2.7, not a clinical calculator.</p></div>;
}
function Folding(){
const [step,setStep]=useState(0);
const names=["Primary","Secondary","Tertiary","Quaternary"];
const details=["Linear amino acid sequence joined by peptide bonds.","Local α-helices and β-sheets stabilized by backbone hydrogen bonds.","Three-dimensional fold of one chain, influenced by hydrophobic effects and other interactions.","Association of multiple polypeptide subunits; not all proteins have this level."];
return <div className="space-y-4"><BioScene id="protein-structure" phase={step}/><p className={card}>{details[step]}</p><Steps labels={names} step={step} setStep={setStep}/><p className="text-xs text-slate-500">Schematic structural hierarchy, not a molecular dynamics or folding prediction model.</p></div>;
}
function Vitamins({id}:{id:BioLabId}){
const [b12,setB12]=useState(true),[folate,setFolate]=useState(true),[skin,setSkin]=useState(true),[liver,setLiver]=useState(true),[kidney,setKidney]=useState(true);
const toggle=(label:string,value:boolean,set:(v:boolean)=>void)=><label className={card+" flex items-center gap-2"}><input type="checkbox" checked={value} onChange={e=>set(e.target.checked)}/>{label}</label>;
return id==="b12-folate"?<div className="space-y-3"><BioScene id={id} flags={[b12,folate,b12&&folate]}/>{toggle("Vitamin B12 available",b12,setB12)}{toggle("Folate available",folate,setFolate)}<div className={card}>One-carbon metabolism → nucleotide synthesis → red cell maturation</div><Metrics values={{"DNA synthesis":b12&&folate?"Supported":"Impaired","Homocysteine":b12&&folate?"Typical":"May rise","Methylmalonic acid":b12?"Typical":"May rise"}}/><p className="text-sm">{!b12?"B12 deficiency may cause neurological dysfunction even when anaemia is corrected by folate.":!folate?"Folate deficiency impairs DNA synthesis but does not typically raise methylmalonic acid.":"Both cofactors support normal nucleotide synthesis."}</p><p className="text-xs text-slate-500">Qualitative teaching model, not diagnostic criteria.</p></div>:<div className="space-y-3"><BioScene id={id} flags={[skin,skin&&liver,skin&&liver&&kidney]}/>{toggle("Vitamin D input (skin or diet)",skin,setSkin)}{toggle("Liver activation",liver,setLiver)}{toggle("Kidney activation",kidney,setKidney)}<div className="flex flex-wrap gap-2">{[["Vitamin D",skin],["25-OH vitamin D",skin&&liver],["1,25-(OH)₂ vitamin D",skin&&liver&&kidney]].map(([label,ok])=><span key={String(label)} className={card+(ok?" border-teal-500":" opacity-50")}>{String(label)} →</span>)}</div><Metrics values={{"Calcitriol":skin&&liver&&kidney?"Supported":"Reduced","Calcium absorption":skin&&liver&&kidney?"Supported":"May fall"}}/><p className="text-sm">The liver produces 25-hydroxyvitamin D; the kidney produces active calcitriol. PTH, phosphate and feedback regulation also influence activation.</p><p className="text-xs text-slate-500">Qualitative pathway, not a patient-specific prediction.</p></div>;
}
export function BiochemistryLab({topic,entry}:{topic:string;entry:string}){
const labs=BIOCHEMISTRY_LABS.filter(l=>l.topic===topic);
const [selected,setSelected]=useState<BioLabId|null>(null);
const lab=labs.find(l=>l.id===selected)||labs.find(l=>l.id===entry)||labs[0];
if(!lab)return null;
const id=lab.id;
return <section aria-label="Biochemistry simulations" className="rounded-2xl border border-teal-200 bg-white p-4 shadow-sm dark:border-teal-800 dark:bg-slate-900 sm:p-5"><p className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">Interactive 3D biochemistry lab</p><h2 className="mt-1 text-xl font-bold">{lab.name}</h2><p className="mb-4 text-sm text-slate-600 dark:text-slate-300">{lab.description}</p><div className="mb-4 flex flex-wrap gap-2" aria-label="Choose simulation">{labs.map(l=><button key={l.id} aria-pressed={l.id===id} className={l.id===id?button:secondary} onClick={()=>setSelected(l.id)}>{l.name}</button>)}</div>{id==="glycolysis"||id==="tca-cycle"?<Pathway key={id} id={id}/>:id==="oxidative-phosphorylation"?<ETC/>:id==="enzyme-kinetics"||id==="enzyme-inhibition"?<Enzyme key={id} inhibition={id==="enzyme-inhibition"}/>:id==="haemoglobin"?<Haemoglobin/>:id==="protein-structure"?<Folding/>:<Vitamins key={id} id={id}/>}</section>;
}
