"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { SUBJECTS } from "@/lib/content";
import { REVISION_CATALOGUE } from "@/lib/revision-catalogue";
import { LessonRevision, RevisionSheet } from "@/components/ui/LessonRevision";

function subscribe(fn: () => void) {
  window.addEventListener("hashchange", fn);
  return () => window.removeEventListener("hashchange", fn);
}
const readHash = () => location.hash;
const emptyHash = () => "";
const field = "mt-1 block w-full rounded-lg border bg-white p-2 text-slate-900";
const names = {module:"Module", topic:"Topic", lesson:"Lesson"} as const;

export default function RevisionLibrary() {
  const fragment = useSyncExternalStore(subscribe, readHash, emptyHash);
  const params = new URLSearchParams(fragment.slice(1));
  const requested = params.get("level");
  const level = requested === "module" || requested === "topic" ? requested : "lesson";
  const course = params.get("course") || "";
  const year = params.get("year") || "";
  const query = params.get("q") || "";
  const needle = query.toLowerCase().trim();
  const scope = REVISION_CATALOGUE.filter(r=>r.level===level && (!course || r.course===course));
  const years = [...new Set(scope.map(r=>r.year))].sort((a,b)=>a-b);
  const hits = scope.filter(r=>(!year || String(r.year)===year) &&
    [r.name, r.context, r.entry?.summary].join(" ").toLowerCase().includes(needle));
  const active = hits.find(r=>r.id===params.get("item") && (!params.get("itemCourse") || params.get("itemCourse")===r.course)) ?? hits[0];
  function change(fields:Record<string,string>, replace=false) {
    const next = new URLSearchParams(params);
    for (const [field,value] of Object.entries(fields)) {
      if (value) next.set(field,value); else next.delete(field);
    }
    if (!next.has("item")) next.delete("itemCourse");
    const hash = "#" + next.toString();
    if (hash === location.hash) return;
    window.history[replace ? "replaceState" : "pushState"](null,"",hash);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }
  return <div className="mx-auto max-w-5xl space-y-5 px-4 py-6">
    <Link className="text-sm underline" href="/study">← Study room</Link>
    <h1 className="text-3xl font-bold">Mind maps &amp; notes</h1>
    <div role="group" aria-label="Map level" className="flex flex-wrap gap-2">
      {(["module","topic","lesson"] as const).map(key=><button key={key} type="button" aria-pressed={level===key}
        className="rounded-lg border px-4 py-2 text-sm font-semibold aria-pressed:bg-teal-800 aria-pressed:text-white"
        onClick={()=>change({level:key,item:"",q:""})}>{names[key]}s</button>)}
    </div>
    <div className="grid gap-3 text-sm sm:grid-cols-2">
      <label>Course<select className={field} value={course} onChange={e=>change({course:e.target.value,item:"",year:""})}>
        <option value="">All courses</option>{SUBJECTS.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}
      </select></label>
      <label>Study year<select className={field} value={year} onChange={e=>change({year:e.target.value,item:""})}>
        <option value="">All years</option>{years.map(y=><option key={y} value={y}>Year {y}</option>)}
      </select></label>
      <label>Find a {level}<input className={field} type="search" value={query} onChange={e=>change({q:e.target.value,item:""},true)} /></label>
      {active && <label>{names[level]} · {hits.length} available<select className={field} value={active.course + ":" + active.id}
        onChange={e=>{const chosen=hits.find(r=>r.course+":"+r.id===e.target.value);if(chosen)change({itemCourse:course?"":chosen.course,item:chosen.id});}}>
        {hits.map(r=><option key={r.course+":"+r.id} value={r.course+":"+r.id}>{r.name} · {r.context} · Y{r.year}</option>)}
      </select></label>}
    </div>
    {active ? <div key={active.level+":"+active.course+":"+active.id} className="space-y-4">
      <p className="text-sm">{SUBJECTS.find(s=>s.id===active.course)?.name} · Year {active.year} · {active.context}</p>
      {active.entry ? <LessonRevision entry={active.entry}/> : <RevisionSheet title={active.name} level={active.level}
        noteId={active.level+":"+active.course+":"+active.id} branches={active.branches()}/>}
      <Link className="inline-block font-semibold underline" href={active.source}>
        {active.entry ? "Read the full lesson" : active.source.startsWith("/physiology/") ? "Open simulation" : active.source.includes("#entry-") ? "Read the topic lesson" : "Open course material"} →
      </Link>
    </div> : <p role="status">No {level}s match this search.</p>}
  </div>;
}
