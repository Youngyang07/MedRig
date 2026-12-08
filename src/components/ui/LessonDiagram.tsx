"use client";

import { useEffect, useState } from "react";
import type { VisualLesson } from "@/lib/visual-lessons";
import "./lesson-diagram.css";

export function LessonDiagram({ visual }: { visual: VisualLesson }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const count = visual.labels.length;
  useEffect(() => {
    if (!playing || count < 2) return;
    const timer = window.setInterval(() => setStep(index => (index + 1) % count), 1400);
    return () => window.clearInterval(timer);
  }, [playing, count]);
  const ordered = visual.kind !== "comparison";
  const Sequence = ordered ? "ol" : "ul";
  function select(index: number) { setPlaying(false); setStep(index); }
  return <figure className="lesson-diagram" data-kind={visual.kind}>
    <figcaption>Labelled {ordered ? visual.kind === "cycle" ? "cycle map" : "process diagram" : "concept comparison"}</figcaption>
    <Sequence className="lesson-diagram-stages">
      {visual.labels.map((label, i) => <li key={i}>
        {ordered ? <button type="button" aria-current={step === i ? "step" : undefined} onClick={() => select(i)}>
          <span className="lesson-step-number" aria-hidden="true">{i + 1}</span>{label}
        </button> : <span className="lesson-comparison-label">{label}</span>}
      </li>)}
    </Sequence>
    {visual.kind === "cycle" && count > 1 && <p className="lesson-cycle-return">↻ Returns to {visual.labels[0]}</p>}
    <p>{visual.caption}</p>
    {ordered && count > 1 && <div className="lesson-diagram-controls">
      <button type="button" onClick={() => setPlaying(value => !value)}>{playing ? "Pause" : "Play stages"}</button>
      <button type="button" onClick={() => select((step + 1) % count)}>Next stage</button>
      <button type="button" onClick={() => select(0)}>Reset</button>
      <span>Stage {step + 1} of {count}</span>
    </div>}
    <small>Conceptual teaching diagram · not to scale</small>
  </figure>;
}
