"use client";

import { useId, useState, useSyncExternalStore } from "react";
import type { RevisionBranch } from "@/lib/revision-catalogue";
import { type Entry, atLevel } from "@/lib/content-types";
import { getChapter } from "@/lib/content/detailed-chapters";
import { VISUAL_LESSONS } from "@/lib/visual-lessons";
import "./lesson-revision.css";

const noteEvent = "medrig:lesson-note";
function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(noteEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(noteEvent, onChange);
  };
}

function PersonalNote({ noteId }: { noteId: string }) {
  const key = "medrig:note:" + noteId;
  const [unsaved, setUnsaved] = useState<string | null>(null);
  const saved = useSyncExternalStore(subscribe, () => {
    try { return window.localStorage.getItem(key) ?? ""; } catch { return ""; }
  }, () => "");
  function edit(value: string) {
    try {
      if (value) window.localStorage.setItem(key, value);
      else window.localStorage.removeItem(key);
      setUnsaved(null);
      window.dispatchEvent(new Event(noteEvent));
    } catch { setUnsaved(value); }
  }
  return <div className="revision-personal">
    <label><strong>My notes</strong>
      <textarea value={unsaved ?? saved} onChange={event => edit(event.target.value)} rows={3}
        placeholder="Add a connection, a question or a memory aid…" />
    </label>
    <small role="status">{unsaved !== null ? "Storage unavailable. Copy your note before leaving this map." : saved ? "Saved on this device" : "Notes are saved on this device."}</small>
  </div>;
}

function branchesFor(entry: Entry) {
  const chapter = getChapter(entry.id);
  const visual = VISUAL_LESSONS[entry.id];
  const level = entry.subject === "nursing" ? "nursing" : "mbbs";
  const concepts = chapter?.labels ?? visual?.labels;
  const branches = [
    { title: "Foundations", points: [chapter?.foundations ?? atLevel(entry.description, level)] },
    { title: "Mechanism", points: [chapter?.mechanism ?? (entry.function && atLevel(entry.function, level)) ?? visual?.note] },
    { title: "Key concepts", points: concepts },
    { title: "Application", points: [chapter?.application ?? (entry.clinical && atLevel(entry.clinical, level))] },
    { title: "Recall", points: [entry.mnemonic, chapter?.question], answer: chapter?.options[chapter.answer] },
  ];
  return branches.flatMap(({ title, points, answer }) => {
    const text = points?.filter((point): point is string => Boolean(point?.trim()));
    return text?.length ? [{ title, text, answer }] : [];
  });
}

export function LessonRevision({ entry }: { entry: Entry }) {
  return <RevisionSheet title={entry.name} noteId={entry.subject + ":" + entry.id} branches={branchesFor(entry)} />;
}

export function RevisionSheet({title, noteId, branches}: {title:string; noteId:string; branches:RevisionBranch[]}) {
  const [selected, setSelected] = useState(0);
  const panel = useId();
  const active = branches[selected];
  if (!active) return null;
  return <section aria-label={title + " mind map and revision notes"} className="revision-sheet">
    <div className="revision-map">
      <div className="revision-root"><span>Mind map</span><h3>{title}</h3></div>
      <ul className="revision-branches">
        {branches.map((branch, index) => <li key={branch.title} data-tone={index % 5}>
          <button type="button" aria-label={branch.title} aria-controls={panel} aria-pressed={index === selected}
            onClick={() => setSelected(index)}>
            <b>{branch.title}</b>
            <span>{branch.title === "Key concepts" ? branch.text.join(" · ") : branch.text[0]}</span>
          </button>
        </li>)}
      </ul>
    </div>
    <div className="revision-notes" id={panel}>
      <header><span>Revision notes</span><h4>{active.title}</h4></header>
      {active.text.map(point => <p key={point}>{point}</p>)}
      {active.answer && <details key={noteId}><summary>Reveal answer</summary><p>{active.answer}</p></details>}
      {active.links && <ul className="mt-4 space-y-2 text-sm">{active.links.map(link => <li key={link.href}>
        <a className="font-semibold underline" href={link.href}>{link.name} →</a>
      </li>)}</ul>}
    </div>
    <PersonalNote key={noteId} noteId={noteId} />
  </section>;
}
