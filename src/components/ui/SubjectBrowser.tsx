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
  const linkedTopic = subject.topics.find((topic) => fragment === `#topic-${topic.id}`);
  const linkedEntry = linkedTopic?.entries[0] ?? subject.topics
    .flatMap((topic) => topic.entries)
    .find((entry) => fragment === `#entry-${encodeURIComponent(entry.id)}`);
  const selectedId =
    (selection?.fragment === fragment ? selection.id : null) ??
    linkedEntry?.id ??
    subject.topics[0]?.entries[0]?.id ??
    null;

  const selected = subject.topics
    .map((topic) => {
      const entry = topic.entries.find((e) => e.id === selectedId);
      return entry ? { entry, topic } : null;
    })
    .find((hit) => hit !== null);

  const entries=subject.topics.flatMap(t=>t.entries);
  const position=entries.findIndex(e=>e.id===selectedId);
  const search=query.trim().toLowerCase();
  function choose(id:string){const hash="#entry-"+encodeURIComponent(id);setSelection({fragment:hash,id});window.history.replaceState(null,"",hash);window.dispatchEvent(new HashChangeEvent("hashchange"));if(window.matchMedia("(max-width:1023px)").matches){window.requestAnimationFrame(()=>reading.current?.scrollIntoView({block:"start",behavior:"auto"}));}}
  const visible=subject.topics.map(t=>({...t,entries:t.entries.filter(e=>!search||[t.name,e.name,e.summary].some(s=>s.toLowerCase().includes(search)))})).filter(t=>t.entries.length>0);
  return (
    <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
      {/* ------------------------------------------------------- contents */}
      <aside aria-label="Course topics" className="space-y-4"><h2 className="text-lg font-bold">Course topics</h2><div className="rounded-xl border p-3"><label className="text-sm font-semibold">Find a lesson<input value={query} onChange={e=>setQuery(e.target.value)} type="search" placeholder="Search this course" className="mt-2 w-full rounded-lg border bg-transparent p-2 text-sm"/></label><p className="mt-2 text-xs">{visible.reduce((n,t)=>n+t.entries.length,0)} of {entries.length} lessons</p></div>
        {visible.length===0&&<p className="rounded-lg border p-3 text-sm">No matching lessons. Try another search.</p>}
        {visible.map((topic) => (
          <div key={topic.id} id={`topic-${topic.id}`} className="scroll-mt-20 rounded-xl border p-3">
            <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-200">
              <span
                aria-hidden
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: topic.color }}
              />
              <span>{subject.topics.findIndex(t=>t.id===topic.id)+1}. {topic.name}</span>
            </h3>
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
      </aside>

      {/* --------------------------------------------------------- reading */}
      <div ref={reading} className="min-w-0 scroll-mt-20 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3"><span className="text-sm font-semibold">Lesson {position+1} of {entries.length}</span><div className="flex gap-2"><button className="rounded-lg border px-3 py-2 text-sm disabled:opacity-40" disabled={position<=0} onClick={()=>choose(entries[position-1].id)}>← Previous</button><button className="rounded-lg bg-teal-700 px-3 py-2 text-sm text-white disabled:opacity-40" disabled={position<0||position>=entries.length-1} onClick={()=>choose(entries[position+1].id)}>Next →</button></div></div>
        {selected ? <CourseLesson key={selected.entry.id} entry={selected.entry} topic={selected.topic}/> : <p className="text-sm text-slate-500">Pick a topic to start reading.</p>}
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
  );
}
