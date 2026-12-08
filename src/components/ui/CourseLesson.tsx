"use client";
import {LessonRevision} from "./LessonRevision";
import {getChapter} from "@/lib/content/detailed-chapters";
import {ChapterReader} from "@/components/ui/ChapterReader";
import {AnimationPlayer} from "@/components/animation/AnimationPlayer";
import {animationsFor} from "@/lib/animations/registry";
import Link from "next/link";
import {useEffect,useState} from "react";
import {atLevel,type Entry,type Topic} from "@/lib/content-types";
import {VISUAL_LESSONS,TOPIC_NOTES,type VisualLesson} from "@/lib/visual-lessons";
function Diagram({visual}:{visual:VisualLesson}){const [step,setStep]=useState(0),[playing,setPlaying]=useState(false);const n=visual.labels.length;useEffect(()=>{if(!playing)return;const timer=window.setInterval(()=>setStep(i=>(i+1)%n),1400);return()=>window.clearInterval(timer);},[playing,n]);const ordered=visual.kind!=="comparison";return <figure className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950"><figcaption className="font-semibold">Labelled {visual.kind==="comparison"?"concept comparison":visual.kind==="cycle"?"cycle map":"process diagram"}</figcaption><div className={ordered?"flex flex-wrap items-center gap-2":"grid gap-2 sm:grid-cols-2"}>{visual.labels.map((label,i)=><div key={label} className="flex min-w-0 items-center gap-2"><div aria-current={ordered&&step===i?"step":undefined} className={"flex-1 rounded-lg border p-3 text-sm font-medium "+(ordered&&step===i?"border-teal-600 bg-teal-100 text-teal-950 dark:bg-teal-900 dark:text-teal-50":"border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-800")}>{label}</div>{ordered&&i<n-1&&<span aria-hidden="true" className="text-teal-700 dark:text-teal-300">→</span>}{visual.kind==="cycle"&&i===n-1&&<span className="text-xs">↻ returns to start</span>}</div>)}</div><p className="text-sm leading-relaxed">{visual.caption}</p>{ordered&&<div className="flex flex-wrap items-center gap-2"><button type="button" onClick={()=>setPlaying(v=>!v)} className="rounded-lg bg-teal-700 px-3 py-2 text-sm text-white">{playing?"Pause":"Play stages"}</button><button type="button" onClick={()=>{setPlaying(false);setStep(i=>(i+1)%n)}} className="rounded-lg border px-3 py-2 text-sm">Next stage</button><button type="button" onClick={()=>{setPlaying(false);setStep(0)}} className="rounded-lg border px-3 py-2 text-sm">Reset</button><span className="text-xs">Stage {step+1} of {n}</span></div>}<p className="text-xs text-slate-500 dark:text-slate-400">Conceptual teaching diagram, not to scale. Highlighting indicates the current concept, not physical motion.</p></figure>;}

export function CourseLesson({entry,topic}:{entry:Entry;topic:Topic}){
 const chapter=getChapter(entry.id);
 const visual=VISUAL_LESSONS[entry.id];
 const description=atLevel(entry.description,"mbbs");
 const functionText=entry.function?atLevel(entry.function,"mbbs"):"";
 const clinical=entry.clinical?atLevel(entry.clinical,"mbbs"):"";
 const nursingClinical=entry.subject==="nursing"?entry.clinical?.nursing:undefined;
 const notes=[entry.summary,visual?.caption,entry.mnemonic].filter((s):s is string=>!!s);
 const overview=TOPIC_NOTES[topic.id]??atLevel(topic.overview,"mbbs");
 return <article aria-label={entry.name} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
 <header className="border-b pb-4"><p className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-300">{topic.name}</p><h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{entry.name}</h2>{entry.latin&&<p className="mt-1 text-sm italic">{entry.latin}</p>}</header>
 <details className="rounded-lg border p-3"><summary className="cursor-pointer text-sm font-semibold">About {topic.name}</summary><p className="mt-2 text-sm leading-relaxed">{overview}</p></details>
 <details className="rounded-xl border p-3"><summary className="cursor-pointer font-semibold">Mind map &amp; revision notes</summary><div className="mt-3"><LessonRevision key={entry.id} entry={entry}/></div></details>
 {chapter?<ChapterReader chapter={chapter}/>:<><section className="space-y-2"><h3 className="text-lg font-semibold">{entry.subject==="anatomy"?"Structure and anatomy":"Description"}</h3><p className="whitespace-pre-line text-sm leading-relaxed sm:text-base">{description}</p>{visual&&visual.note!==description&&<p className="text-sm leading-relaxed sm:text-base">{visual.note}</p>}</section>{functionText&&functionText!==description&&<section className="space-y-2"><h3 className="text-lg font-semibold">Function and mechanism</h3><p className="text-sm leading-relaxed sm:text-base">{functionText}</p></section>}{clinical&&<section className="rounded-xl border-l-4 border-teal-600 bg-slate-50 p-4 dark:bg-slate-800"><h3 className="font-semibold">Clinical relevance</h3><p className="mt-2 text-sm leading-relaxed">{clinical}</p>{nursingClinical&&nursingClinical!==clinical&&<p className="mt-2 text-sm leading-relaxed">{nursingClinical}</p>}</section>}</>}
 {visual?<Diagram key={entry.id} visual={visual}/>:entry.subject==="anatomy"?<section className="rounded-lg border p-3 text-sm"><h3 className="font-semibold">3D anatomical reference</h3><p className="mt-1">Explore the corresponding anatomy in the MedRig atlas. Approximate geometry is identified by the viewer.</p><Link className="mt-2 inline-block font-semibold text-teal-700 dark:text-teal-300" href="/explore">Open anatomy explorer →</Link></section>:null}
 {animationsFor(entry.id).map(a=><AnimationPlayer key={a.id} animation={a}/>)}
 {notes.length>0&&<section className="revision-digest"><h3>Key points</h3><ul className="revision-points">{[...new Set(notes)].map(note=><li key={note}>{note}</li>)}</ul></section>}
 <section className="rounded-lg border p-3"><h3 className="font-semibold">Practice and revision</h3><div className="mt-2 flex flex-wrap gap-3 text-sm"><Link href="/study" className="font-semibold underline">Revision cards →</Link><Link href="/quiz" className="font-semibold underline">Practice assessments →</Link><Link href="/evidence" className="font-semibold underline">Evidence notes →</Link></div><p className="mt-3 text-xs">Educational material; independent academic review pending. Not clinical guidance.</p></section>
 </article>
}
