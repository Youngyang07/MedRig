"use client";

import { useId, useState, useSyncExternalStore } from "react";
import type { RevisionBranch } from "@/lib/revision-catalogue";
import { type Entry, atLevel } from "@/lib/content-types";
import { getChapter } from "@/lib/content/detailed-chapters";
import { VISUAL_LESSONS, type VisualLesson } from "@/lib/visual-lessons";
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
  const fieldId = useId();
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
    <label htmlFor={fieldId}><strong>My notes</strong></label>
    <textarea id={fieldId} value={unsaved ?? saved} onChange={event => edit(event.target.value)} rows={3}
      placeholder="Add a connection, a question or a memory aid…" />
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
  return <RevisionSheet title={entry.name} level="lesson" summary={entry.summary}
    noteId={entry.subject + ":" + entry.id} branches={branchesFor(entry)} visual={VISUAL_LESSONS[entry.id]} />;
}

const tones: Record<string, string> = {
  Mechanism: "blue", "Key concepts": "blue", Application: "violet",
  "Apply the idea": "violet", Recall: "amber", "Module recall": "amber",
  "Syllabus topics": "blue", "Related syllabus topics": "blue", "Year objectives": "violet",
};

function ConceptFigure({ visual }: { visual: VisualLesson }) {
  const List = visual.kind === "comparison" ? "ul" : "ol";
  return <figure className="revision-figure">
    <List aria-label={visual.kind === "comparison" ? "Concept comparison" : visual.kind === "cycle" ? "Cycle stages" : "Process stages"}
      className="revision-concepts" data-kind={visual.kind}>
      {visual.labels.map((label, index) => <li key={index}>{label}</li>)}
    </List>
    <figcaption>{visual.caption}</figcaption>
  </figure>;
}

function NoteSection({ branch, title, id, visual }: {
  branch: RevisionBranch; title: string; id: string; visual?: VisualLesson;
}) {
  const points = visual ? branch.text.filter(point => !visual.labels.includes(point)) : branch.text;
  return <section className="revision-section" aria-labelledby={id} data-tone={tones[branch.title]}>
    <h4 id={id} tabIndex={-1}><span>{title}</span></h4>
    {points.length > 1 ? <ul className="revision-points">{points.map((point, index) =>
      <li key={index}>{point}</li>)}</ul> : points.length === 1 && <p>{points[0]}</p>}
    {visual && <ConceptFigure visual={visual} />}
    {branch.answer && <details className="revision-answer"><summary>Reveal answer</summary><p>{branch.answer}</p></details>}
    {Boolean(branch.links?.length) && <ul className="revision-links">{branch.links?.map(link =>
      <li key={link.href}><a href={link.href}>{link.name}<span aria-hidden="true"> ↗</span></a></li>)}</ul>}
  </section>;
}

export function RevisionSheet({ title, level, summary, noteId, branches, visual }: {
  title: string; level: "lesson" | "module" | "topic"; summary?: string;
  noteId: string; branches: RevisionBranch[]; visual?: VisualLesson;
}) {
  const [mobileMapOpen, setMobileMapOpen] = useState(false);
  const pageId = useId();
  const titleFor = (branch: RevisionBranch, index: number) =>
    index === 0 && branch.title.toLowerCase() === title.toLowerCase() ? "Key idea" : branch.title;

  function jump(index: number) {
    const heading = document.getElementById(pageId + "-section-" + index);
    if (!heading) return;
    setMobileMapOpen(false);
    heading.focus({ preventScroll: true });
    // Wait for the mobile outline to close before measuring the final position.
    requestAnimationFrame(() => heading.scrollIntoView({ block: "start" }));
  }

  if (!branches.length) return null;
  return <section aria-label={title + " mind map and revision notes"} className="revision-sheet">
    <header className="revision-heading">
      <div className="revision-kicker">{level} notes</div>
      <h3>{title}</h3>
      {summary && !branches[0].text.includes(summary) && <p>{summary}</p>}
    </header>
    <div className="revision-body">
      <nav className="revision-map" aria-label={title + " mind map"}>
        <div className="revision-outline">
          <div className="revision-map-title">Mind map</div>
          <button className="revision-map-toggle" type="button" aria-expanded={mobileMapOpen}
            aria-controls={pageId + "-branches"} onClick={() => setMobileMapOpen(!mobileMapOpen)}>
            Mind map <span aria-hidden="true">{mobileMapOpen ? "−" : "+"}</span>
          </button>
          <ul id={pageId + "-branches"} className="revision-branches" data-open={mobileMapOpen}>
            {branches.map((branch, index) => <li key={index} data-tone={tones[branch.title]}>
              <button type="button" aria-controls={pageId + "-section-" + index} onClick={() => jump(index)}>
                {titleFor(branch, index)}
              </button>
            </li>)}
          </ul>
        </div>
      </nav>
      <div className="revision-notes">
        {branches.map((branch, index) => <NoteSection key={index} branch={branch} title={titleFor(branch, index)}
          id={pageId + "-section-" + index} visual={branch.title === "Key concepts" ? visual : undefined} />)}
      </div>
    </div>
    <PersonalNote key={noteId} noteId={noteId} />
  </section>;
}
