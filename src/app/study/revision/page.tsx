"use client";

import Link from "next/link";
import { useState } from "react";
import { ALL_ENTRIES, SUBJECTS } from "@/lib/content";
import { LessonRevision } from "@/components/ui/LessonRevision";

export default function RevisionLibrary() {
  const [subject, setSubject] = useState("");
  const [query, setQuery] = useState("");
  const [chosen, setChosen] = useState("");
  const needle = query.toLocaleLowerCase().trim();
  const hits = ALL_ENTRIES.filter(entry => (!subject || entry.subject === subject)
    && (entry.name + " " + entry.summary).toLocaleLowerCase().includes(needle));
  const active = hits.find(entry => entry.subject + "/" + entry.id === chosen) ?? hits[0];
  const field = "mt-1 block w-full rounded-lg border bg-white p-2 text-slate-900";
  return <div className="mx-auto max-w-5xl space-y-5 px-4 py-6">
    <Link className="text-sm underline" href="/study">← Study room</Link>
    <h1 className="text-3xl font-bold">Mind maps &amp; notes</h1>
    <div className="grid gap-3 text-sm sm:grid-cols-2">
      <label>Course<select className={field} value={subject} onChange={e => setSubject(e.target.value)}>
        <option value="">All courses</option>{SUBJECTS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select></label>
      <label>Find a lesson<input className={field} type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>
      {active && <label className="sm:col-span-2">Lesson · {hits.length} available<select className={field}
        value={active.subject + "/" + active.id} onChange={e => setChosen(e.target.value)}>
        {hits.map(entry => <option key={entry.subject + "/" + entry.id} value={entry.subject + "/" + entry.id}>{entry.name} · {entry.subject}</option>)}
      </select></label>}
    </div>
    {active ? <>
      <LessonRevision key={active.subject + "/" + active.id} entry={active} />
      <Link className="inline-block font-semibold underline" href={"/subjects/" + active.subject + "#entry-" + active.id}>Read the full lesson →</Link>
    </> : <p role="status">No lessons match this search.</p>}
  </div>;
}
