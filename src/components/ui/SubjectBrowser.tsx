"use client";

import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";

import { MicrobiologyLab } from "@/components/ui/MicrobiologyLab";
import { BiochemistryLab } from "@/components/ui/BiochemistryLab";
import { GeneticsLab } from "@/components/ui/GeneticsLab";
import {dataLabForEntry} from "@/lib/data-labs";
import {ScientificDataLab} from "@/components/ui/ScientificDataLab";
import { DrugScienceLab } from "@/components/ui/DrugScienceLab";
import { CourseLesson } from "@/components/ui/CourseLesson";
import { getSubject, getTopic } from "@/lib/content";
import { type Subject } from "@/lib/content-types";
import {COURSE_YEARS,yearLabel,yearForFragment,topicsForYear} from "@/lib/course-years";
import { moduleRevisionId, revisionHref, syllabusRevisionId } from "@/lib/revision-links";
import {curriculumForYear} from "@/lib/curriculum-design";

function subscribeToFragment(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function readFragment() {
  return window.location.hash;
}

function emptyFragment() {
  return "";
}

/**
 * Reading view for one subject.
 *
 * Anatomy has the 3D explorer; every other subject needs a way to read
 * its material directly, so this is the text-first counterpart — topics
 * down the side, entries within them, and the same level-aware detail
 * panel the explorer uses.
 */
export function SubjectBrowser({ subject }: { subject: Subject }) {
  const reading = useRef<HTMLDivElement>(null);
  const [query,setQuery]=useState("");
  const fragment = useSyncExternalStore(subscribeToFragment, readFragment, emptyFragment);
  const [selection, setSelection] = useState<{ fragment: string; id: string } | null>(null);
  const years=COURSE_YEARS[subject.id];
  const year=yearForFragment(subject,fragment);
  const current=years.find(y=>y.year===year)!;
  const yearTopics=topicsForYear(subject,year);
  const curriculum=curriculumForYear(subject.id,year);
  function selectYear(n:number){setQuery("");setSelection(null);const hash="#year-"+n;window.history.pushState(null,"",hash);window.dispatchEvent(new HashChangeEvent("hashchange"));}
  const linkedTopic = yearTopics.find((topic) => fragment === `#topic-${topic.id}`);
  const linkedEntry = linkedTopic?.entries[0] ?? yearTopics
    .flatMap((topic) => topic.entries)
    .find((entry) => fragment === `#entry-${encodeURIComponent(entry.id)}`);
  const selectedId =
    (selection?.fragment === fragment ? selection.id : null) ??
    linkedEntry?.id ??
    yearTopics[0]?.entries[0]?.id ??
    null;

  const selected = yearTopics
    .map((topic) => {
      const entry = topic.entries.find((e) => e.id === selectedId);
      return entry ? { entry, topic } : null;
    })
    .find((hit) => hit !== null);

  const entries=yearTopics.flatMap(t=>t.entries);
  const position=entries.findIndex(e=>e.id===selectedId);
  const search=query.trim().toLowerCase();
  function choose(id:string){const hash="#entry-"+encodeURIComponent(id);setSelection({fragment:hash,id});window.history.replaceState(null,"",hash);window.dispatchEvent(new HashChangeEvent("hashchange"));if(window.matchMedia("(max-width:1023px)").matches){window.requestAnimationFrame(()=>reading.current?.scrollIntoView({block:"start",behavior:"auto"}));}}
  const visible=yearTopics.map(t=>({...t,entries:t.entries.filter(e=>!search||[t.name,e.name,e.summary,...(curriculum?.modules.filter(m=>m.topicIds.includes(t.id)).flatMap(m=>[m.title,...m.subtopics])??[])].some(s=>s.toLowerCase().includes(search)))})).filter(t=>t.entries.length>0);
  return (
    <div className="space-y-5">
      <section aria-label="Study year" className="space-y-3 rounded-2xl border p-4">
        <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-lg font-bold">Select your study year</h2><span className="text-xs">{years.length}-year MedRig learning pathway</span></div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">{years.map(y=><button key={y.year} type="button" aria-pressed={year===y.year} onClick={()=>selectYear(y.year)} className={"rounded-xl border px-3 py-3 text-left "+(year===y.year?"border-teal-700 bg-teal-700 text-white":"hover:border-teal-600")}><span className="block font-semibold capitalize">{yearLabel(y.year)}</span><span className="block mt-1 text-xs">{topicsForYear(subject,y.year).reduce((n,t)=>n+t.entries.length,0)} lessons</span></button>)}</div>
        <div className="rounded-lg bg-slate-100 p-3 dark:bg-slate-800"><p className="text-xs font-semibold uppercase tracking-wider">Year {year}</p><h3 className="mt-1 font-bold">{current.title}</h3><p className="mt-1 text-xs">Select a module to see required topics and currently available lessons. Coverage is partial; this is a study pathway, not an accredited degree timetable.</p></div>
        {curriculum&&<details className="rounded-lg border p-3"><summary className="cursor-pointer font-semibold text-sm">Year {year} learning goals and assessment</summary><dl className="mt-3 space-y-3 text-sm"><div><dt className="font-semibold">Learning outcome</dt><dd>{curriculum.outcome}</dd></div><div><dt className="font-semibold">Practical learning design</dt><dd>{curriculum.practical}</dd></div><div><dt className="font-semibold">Proposed assessment</dt><dd>{curriculum.assessment}</dd></div></dl><p className="mt-2 text-xs">Practical and assessment targets may require further development and independent review.</p></details>}
        {current.related.length>0&&<div><p className="text-sm font-semibold">Related learning for this year</p><div className="mt-2 flex flex-wrap gap-2">{current.related.map(r=><Link key={r.href} href={r.href} className="rounded-lg border px-3 py-2 text-sm underline">{r.name}</Link>)}</div></div>}
      </section>
      <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
      {/* ------------------------------------------------------- contents */}
      <aside aria-label="Course topics" className="space-y-4"><h2 className="text-lg font-bold">Year {year} topics</h2><div className="rounded-xl border p-3"><label className="text-sm font-semibold">Find topics or lessons<input value={query} onChange={e=>setQuery(e.target.value)} type="search" placeholder="Search topics and lessons" className="mt-2 w-full rounded-lg border bg-transparent p-2 text-sm"/></label><p className="mt-2 text-xs">{visible.reduce((n,t)=>n+t.entries.length,0)} of {entries.length} lessons</p></div>
        {visible.length===0&&!curriculum?.modules.some(m=>[m.title,...m.subtopics].some(s=>s.toLowerCase().includes(search)))&&<p className="rounded-lg border p-3 text-sm">No matching topics or lessons.</p>}
        {curriculum?.modules.map((m,index)=>{
          const moduleId=moduleRevisionId(year,m.title);
          const topics=visible.filter(t=>m.topicIds.includes(t.id));
          const allTopics=yearTopics.filter(t=>m.topicIds.includes(t.id));
          const count=allTopics.reduce((n,t)=>n+t.entries.length,0);
          const match=!search||[m.title,...m.subtopics].some(s=>s.toLowerCase().includes(search))||topics.length>0;
          if(!match)return null;
          return <details key={year+":"+m.title} open={topics.some(t=>t.entries.some(e=>e.id===selectedId))||!!search} className="rounded-xl border p-3">
            <summary className="cursor-pointer text-sm font-semibold">{index+1}. {m.title}<span className="ml-2 block text-xs font-normal text-slate-500 dark:text-slate-400">{count?count+" lessons · "+m.subtopics.filter(s=>allTopics.some(t=>t.entries.some(e=>e.name===s))).length+"/"+m.subtopics.length+" individual topics":m.related?.length?"Related lessons available · partial coverage":"Content in development"}</span></summary>
            <div className="mt-3 space-y-2">
              <Link href={revisionHref("module",subject.id,moduleId)} className="block text-sm font-semibold underline">Module mind map &amp; notes →</Link>
              <p className="text-xs font-semibold">Topic lessons</p>
              <ul className="space-y-1 text-sm">{m.subtopics.map(s=>{const lesson=allTopics.flatMap(t=>t.entries).find(e=>e.name===s);return <li key={s}>{lesson?<button type="button" onClick={()=>choose(lesson.id)} aria-current={selectedId===lesson.id?"page":undefined} className={"w-full rounded-md px-2 py-1.5 text-left "+(selectedId===lesson.id?"bg-teal-700 text-white":"font-medium text-teal-700 hover:bg-slate-100 dark:text-teal-300 dark:hover:bg-slate-800")}>{s}</button>:<div className="px-2 py-1.5 text-xs text-slate-500 dark:text-slate-400">{s}{subject.id==="mbbs"&&<span className="block text-[10px]">Individual lesson pending</span>}<Link className="block font-semibold underline" href={revisionHref("topic",subject.id,syllabusRevisionId(moduleId,s))}>Topic map &amp; notes →</Link></div>}</li>})}</ul>
              {m.related?.length? <div className="space-y-1"><p className="text-xs font-semibold">Related MedRig lessons</p>{m.related.map(r=><Link key={r.href} href={r.href} className="block text-xs font-semibold underline">{r.name}</Link>)}</div>:null}
              {count>0&&<p className="mt-2 text-xs font-semibold">All available lessons</p>}
              {topics.map((topic) => (
          <div key={topic.id} id={`topic-${topic.id}`} className="scroll-mt-20 rounded-xl border p-3">
            <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-200">
              <span
                aria-hidden
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: topic.color }}
              />
              <span>{yearTopics.findIndex(t=>t.id===topic.id)+1}. {topic.name}</span>
            </h3>
            <Link className="mb-2 block text-xs font-semibold underline" href={revisionHref("topic",subject.id,topic.id)}>Topic mind map &amp; notes →</Link>
            <ul className="space-y-0.5">
              {topic.entries.map((entry) => (
                <li key={entry.id} id={`entry-${entry.id}`} className="scroll-mt-20">
                  <button
                    type="button"
                    aria-current={selectedId===entry.id?"page":undefined}
                    onClick={() => choose(entry.id)}
                    className={`w-full rounded px-2 py-1 text-left text-sm transition-colors ${
                      selectedId === entry.id
                        ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                        : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/60"
                    }`}
                  >
                    {entry.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}

            </div>
          </details>
        })}
        {visible.filter(t=>!curriculum?.modules.some(m=>m.topicIds.includes(t.id))).map(t=><div key={t.id} className="rounded-lg border p-3"><h3 className="font-semibold">{t.name}</h3><Link className="block text-xs font-semibold underline" href={revisionHref("topic",subject.id,t.id)}>Topic mind map &amp; notes →</Link>{t.entries.map(e=><button key={e.id} className="block text-sm underline py-1" onClick={()=>choose(e.id)}>{e.name}</button>)}</div>)}
      </aside>

      {/* --------------------------------------------------------- reading */}
      <div ref={reading} className="min-w-0 scroll-mt-20 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3"><span className="text-sm font-semibold">Year {year} · Lesson {position+1} of {entries.length}</span><div className="flex gap-2"><button className="rounded-lg border px-3 py-2 text-sm disabled:opacity-40" disabled={position<=0} onClick={()=>choose(entries[position-1].id)}>← Previous</button><button className="rounded-lg bg-teal-700 px-3 py-2 text-sm text-white disabled:opacity-40" disabled={position<0||position>=entries.length-1} onClick={()=>choose(entries[position+1].id)}>Next →</button></div></div>
        {selected ? <CourseLesson key={selected.entry.id} entry={selected.entry} topic={selected.topic}/> : <p className="text-sm text-slate-500">Select an available lesson to start reading.</p>}
        {selected && dataLabForEntry(selected.entry.id) && <ScientificDataLab key={selected.entry.id} id={dataLabForEntry(selected.entry.id)!.id}/>}
        {selected && (subject.id==="pharmacology"||subject.id==="pharmacy") && <DrugScienceLab key={selected.entry.id} entry={selected.entry.id}/>}
        {subject.id === "microbiology" && selected && <MicrobiologyLab key={selected.entry.id} entry={selected.entry.id} />}
        {subject.id === "biochemistry" && selected && <BiochemistryLab key={selected.entry.id} topic={selected.topic.id} entry={selected.entry.id} />}
        {subject.id === "genetics" && selected && <GeneticsLab key={selected.topic.id} topic={selected.topic.id} />}

        {/* A programme points at the subjects it draws on instead of
            copying their topics, so there is one canonical version of
            each and a student sees the same page from either route. */}
        {subject.pathway && subject.pathway.length > 0 && (
          <section className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
            <h3 className="mb-1 text-sm font-semibold text-slate-900 dark:text-white">
              Science behind this course
            </h3>
            <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">
              Explore these related topics in their respective disciplines.
            </p>
            <ul className="space-y-3">
              {subject.pathway.map((step) => {
                const from = getSubject(step.subject);
                return (
                  <li key={step.subject}>
                    <Link
                      href={`/subjects/${step.subject}`}
                      className="text-sm font-medium text-slate-900 hover:underline dark:text-white"
                    >
                      {from?.name}
                    </Link>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{step.note}</p>
                    <ul className="mt-1 flex flex-wrap gap-1.5">
                      {step.topics.map((topicId) => {
                        const t = getTopic(topicId);
                        if (!t) return null;
                        return (
                          <li
                            key={topicId}
                            className="rounded-full border border-slate-200 px-2 py-0.5 text-[11px] text-slate-600 dark:border-slate-700 dark:text-slate-300"
                          >
                            <Link className="hover:underline" href={`/subjects/${step.subject}#topic-${topicId}`}>{t.name}</Link>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Ready to test yourself?{" "}
          <Link href="/study" className="underline hover:text-slate-900 dark:hover:text-white">
            Study room
          </Link>{" "}
          schedules this material for revision, or jump to the{" "}
          <Link href="/quiz" className="underline hover:text-slate-900 dark:hover:text-white">
            quiz
          </Link>
          .
        </p>
      </div>
      </div>
    </div>
  );
}
