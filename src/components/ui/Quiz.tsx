"use client";

import { useMemo, useState } from "react";

import { LevelSwitcher, useLevel } from "@/components/ui/useLevel";
import { SYSTEMS, getSystem } from "@/lib/anatomy/systems";
import { selectQuestions, shuffled } from "@/lib/anatomy/quiz";
import { LEVEL_META, type SystemId } from "@/lib/anatomy/types";

export function Quiz() {
  const { level } = useLevel();
  const [system, setSystem] = useState<SystemId | "all">("all");
  // A seed rather than a shuffled array in state, so "new set" is one
  // number change and the same seed always reproduces the same paper.
  const [seed, setSeed] = useState(1);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const questions = useMemo(() => {
    const pool = selectQuestions({
      level,
      system: system === "all" ? undefined : system,
    });
    return shuffled(pool, seed);
  }, [level, system, seed]);

  const answered = questions.filter((q) => q.id in answers);
  const correct = answered.filter((q) => answers[q.id] === q.answer);

  function reset() {
    setAnswers({});
    setSeed((s) => s + 1);
  }

  return (
    <div className="space-y-5">
      {/* ---------------------------------------------------------- controls */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <label
            htmlFor="quiz-system"
            className="text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            System
          </label>
          <select
            id="quiz-system"
            value={system}
            onChange={(e) => {
              setSystem(e.target.value as SystemId | "all");
              setAnswers({});
            }}
            className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm dark:border-slate-600 dark:bg-slate-800"
          >
            <option value="all">All systems</option>
            {SYSTEMS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name.replace(" System", "")}
              </option>
            ))}
          </select>
        </div>

        <LevelSwitcher compact />

        <div className="ml-auto flex items-center gap-3">
          {answered.length > 0 && (
            <p className="text-sm tabular-nums text-slate-600 dark:text-slate-300">
              <span className="font-semibold text-slate-900 dark:text-white">
                {correct.length}
              </span>
              {" / "}
              {answered.length} correct
            </p>
          )}
          <button
            type="button"
            onClick={reset}
            className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            New set
          </button>
        </div>
      </div>

      {/* --------------------------------------------------------- questions */}
      {questions.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500 dark:border-slate-700">
          No questions yet for {LEVEL_META[level].label} in this system. Try another
          system, or a different level.
        </p>
      ) : (
        <ol className="space-y-3">
          {questions.map((q, qi) => {
            const chosen = answers[q.id];
            const isAnswered = chosen !== undefined;
            const sys = getSystem(q.system);

            return (
              <li
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"
              >
                <div className="mb-3 flex items-start gap-2">
                  <span className="mt-0.5 text-xs font-semibold tabular-nums text-slate-400">
                    {String(qi + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1">
                    <p className="font-medium leading-snug text-slate-900 dark:text-white">
                      {q.prompt}
                    </p>
                    <p
                      className="mt-0.5 text-[11px] font-medium"
                      style={{ color: sys?.color }}
                    >
                      {sys?.name.replace(" System", "")}
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  {q.options.map((option, oi) => {
                    // Once answered, mark the right answer and the learner's
                    // wrong pick; leave the rest neutral so the eye goes to
                    // the two that matter.
                    const isCorrect = oi === q.answer;
                    const isChosen = chosen === oi;
                    const tone = !isAnswered
                      ? "border-slate-200 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:hover:border-slate-500 dark:hover:bg-slate-800/60"
                      : isCorrect
                        ? "border-emerald-400 bg-emerald-50 dark:border-emerald-600 dark:bg-emerald-950/30"
                        : isChosen
                          ? "border-rose-400 bg-rose-50 dark:border-rose-600 dark:bg-rose-950/30"
                          : "border-slate-200 opacity-60 dark:border-slate-700";

                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                        className={`flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-sm transition-colors disabled:cursor-default ${tone}`}
                      >
                        <span className="mt-px font-mono text-xs text-slate-400">
                          {String.fromCharCode(65 + oi)}
                        </span>
                        <span className="text-slate-800 dark:text-slate-200">{option}</span>
                        {isAnswered && isCorrect && (
                          <span
                            aria-label="correct"
                            className="ml-auto text-xs font-semibold text-emerald-700 dark:text-emerald-400"
                          >
                            ✓
                          </span>
                        )}
                        {isAnswered && isChosen && !isCorrect && (
                          <span
                            aria-label="your answer"
                            className="ml-auto text-xs font-semibold text-rose-700 dark:text-rose-400"
                          >
                            ✕
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <p className="mt-3 rounded-lg bg-slate-100 p-3 text-sm leading-relaxed text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                    {q.explanation}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
