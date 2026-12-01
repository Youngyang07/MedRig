"use client";

import Link from "next/link";
import { useCallback, useState, useSyncExternalStore } from "react";

import { useLevel } from "@/components/ui/useLevel";
import { SUBJECTS, getSubject } from "@/lib/content";
import { atLevel, type SubjectId, type TopicId } from "@/lib/content-types";
import { advanceClock, getNow, getServerNow, subscribeClock } from "@/lib/study/clock";
import { MASTERY_LABEL, type Grade, type Mastery } from "@/lib/study/scheduler";
import {
  cardTopicName,
  plannedSessionSize,
  scopeStats,
  startSession,
  subjectProgress,
  topicProgress,
  type ScheduledCard,
} from "@/lib/study/session";
import {
  currentStreak,
  dayKey,
  getServerSnapshot,
  getSnapshot,
  recordReview,
  resetProgress,
  subscribe,
} from "@/lib/study/store";

const SESSION_SIZE = 15;

const GRADES: { grade: Grade; label: string; hint: string; tone: string }[] = [
  {
    grade: "again",
    label: "Again",
    hint: "No idea",
    tone: "border-rose-300 text-rose-700 hover:bg-rose-50 dark:border-rose-700 dark:text-rose-300 dark:hover:bg-rose-950/40",
  },
  {
    grade: "hard",
    label: "Hard",
    hint: "Struggled",
    tone: "border-amber-300 text-amber-700 hover:bg-amber-50 dark:border-amber-700 dark:text-amber-300 dark:hover:bg-amber-950/40",
  },
  {
    grade: "good",
    label: "Good",
    hint: "Recalled it",
    tone: "border-emerald-300 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-700 dark:text-emerald-300 dark:hover:bg-emerald-950/40",
  },
  {
    grade: "easy",
    label: "Easy",
    hint: "Instant",
    tone: "border-sky-300 text-sky-700 hover:bg-sky-50 dark:border-sky-700 dark:text-sky-300 dark:hover:bg-sky-950/40",
  },
];

const MASTERY_TONE: Record<Mastery, string> = {
  new: "bg-slate-200 dark:bg-slate-700",
  learning: "bg-amber-400",
  familiar: "bg-sky-400",
  mastered: "bg-emerald-500",
};

export function StudyRoom() {
  const { level } = useLevel();
  const data = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const [subject, setSubject] = useState<SubjectId | "all">("all");
  const [topic, setTopic] = useState<TopicId | "all">("all");
  const [queue, setQueue] = useState<ScheduledCard[] | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const [done, setDone] = useState(0);

  const scope = {
    level,
    subject: subject === "all" ? undefined : subject,
    topic: topic === "all" ? undefined : topic,
  };

  // See `@/lib/study/clock` for why the time comes from a store rather
  // than a `Date.now()` call in the component body.
  const now = useSyncExternalStore(subscribeClock, getNow, getServerNow);
  const stats = scopeStats(data, scope, now);
  // New material is capped per session, so the real size is usually
  // below SESSION_SIZE. Label the button with what it will actually do.
  const nextSessionSize = plannedSessionSize(data, { ...scope, limit: SESSION_SIZE }, now);
  const streak = currentStreak(data, now);
  const reviewedToday = data.history[dayKey(now)] ?? 0;

  const start = useCallback(() => {
    const at = advanceClock();
    setQueue(startSession({ ...scope, limit: SESSION_SIZE }, at));
    setRevealed(false);
    setPicked(null);
    setDone(0);
  }, [scope.level, scope.subject, scope.topic]); // eslint-disable-line react-hooks/exhaustive-deps

  function grade(g: Grade) {
    if (!queue || queue.length === 0) return;
    const [current, ...rest] = queue;
    advanceClock(recordReview(current.card.id, g));
    setDone((d) => d + 1);
    setRevealed(false);
    setPicked(null);
    // A forgotten card comes back at the end of this session rather than
    // waiting for tomorrow — that second look is where the correction sticks.
    setQueue(g === "again" ? [...rest, current] : rest);
  }

  /* ------------------------------------------------------------ session */
  if (queue && queue.length > 0) {
    const { card } = queue[0];
    const remaining = queue.length;

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setQueue(null)}
            className="text-xs text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            ‹ End session
          </button>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
            <span className="hidden sm:inline">{cardTopicName(card)} · </span>
            <span className="tabular-nums">
              {done} done · {remaining} left
            </span>
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
          {card.kind === "recall" ? (
            <>
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Recall
              </p>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                {card.entry.name}
              </h2>
              {level !== "school" && card.entry.latin && (
                <p className="text-xs italic text-slate-500 dark:text-slate-400">
                  {card.entry.latin}
                </p>
              )}

              {!revealed ? (
                <>
                  <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
                    Say out loud what it is, where it sits and what it does. Then
                    check yourself.
                  </p>
                  <button
                    type="button"
                    onClick={() => setRevealed(true)}
                    className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-slate-900"
                  >
                    Show answer
                  </button>
                </>
              ) : (
                <div className="mt-4 space-y-3 border-t border-slate-200 pt-4 dark:border-slate-700">
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {atLevel(card.entry.description, level)}
                  </p>
                  {card.entry.function && (
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      <span className="font-medium">Function. </span>
                      {atLevel(card.entry.function, level)}
                    </p>
                  )}
                  {level !== "school" && card.entry.clinical && (
                    <p className="rounded-lg border-l-2 border-amber-400 bg-amber-50/70 p-3 text-sm leading-relaxed text-slate-700 dark:border-amber-500 dark:bg-amber-950/25 dark:text-slate-300">
                      {atLevel(card.entry.clinical, level)}
                    </p>
                  )}
                </div>
              )}
            </>
          ) : (
            <>
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Question
              </p>
              <h2 className="text-base font-medium leading-snug text-slate-900 dark:text-white">
                {card.question.prompt}
              </h2>

              <div className="mt-4 space-y-1.5">
                {card.question.options.map((option, oi) => {
                  const isCorrect = oi === card.question.answer;
                  const isChosen = picked === oi;
                  const tone =
                    picked === null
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
                      disabled={picked !== null}
                      onClick={() => {
                        setPicked(oi);
                        setRevealed(true);
                      }}
                      className={`flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-sm transition-colors disabled:cursor-default ${tone}`}
                    >
                      <span className="mt-px font-mono text-xs text-slate-400">
                        {String.fromCharCode(65 + oi)}
                      </span>
                      <span className="text-slate-800 dark:text-slate-200">{option}</span>
                    </button>
                  );
                })}
              </div>

              {picked !== null && (
                <p className="mt-3 rounded-lg bg-slate-100 p-3 text-sm leading-relaxed text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                  {card.question.explanation}
                </p>
              )}
            </>
          )}
        </div>

        {revealed && (
          <div>
            <p className="mb-2 text-xs text-slate-500 dark:text-slate-400">
              {card.kind === "quiz" && picked !== null && picked !== card.question.answer
                ? "You missed this one — grade it honestly so it comes back soon."
                : "How well did you know it?"}
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {GRADES.map((g) => (
                <button
                  key={g.grade}
                  type="button"
                  onClick={() => grade(g.grade)}
                  className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${g.tone}`}
                >
                  {g.label}
                  <span className="block text-[11px] font-normal opacity-70">
                    {g.hint}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  /* --------------------------------------------------------------- done */
  if (queue && queue.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-center dark:border-slate-700 dark:bg-slate-900">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
          Session complete
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {done} {done === 1 ? "card" : "cards"} reviewed.{" "}
          {stats.due > 0
            ? `${stats.due} still due in this scope.`
            : "Nothing else is due right now — come back tomorrow."}
        </p>
        <div className="mt-4 flex justify-center gap-2">
          {stats.due > 0 && (
            <button
              type="button"
              onClick={start}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-slate-900"
            >
              Keep going
            </button>
          )}
          <button
            type="button"
            onClick={() => setQueue(null)}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Back to overview
          </button>
        </div>
      </div>
    );
  }

  /* ----------------------------------------------------------- overview */
  // Show subjects until one is chosen, then drill into its topics —
  // a flat list of every topic across four subjects would be 17 rows
  // of noise.
  const progress =
    subject === "all"
      ? subjectProgress(data, level, now)
      : topicProgress(data, level, subject, now);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-3xl font-bold tabular-nums text-slate-900 dark:text-white">
              {stats.due}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {stats.due === 1 ? "card due" : "cards due"}
              {topic !== "all"
                ? " in this topic"
                : subject !== "all"
                  ? " in this subject"
                  : ""}
            </p>
          </div>
          <div className="flex gap-6 text-right">
            <div>
              <p className="text-lg font-semibold tabular-nums text-slate-900 dark:text-white">
                {reviewedToday}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">today</p>
            </div>
            <div>
              <p className="text-lg font-semibold tabular-nums text-slate-900 dark:text-white">
                {streak}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                day{streak === 1 ? "" : "s"} running
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <label htmlFor="study-subject" className="sr-only">
            Subject
          </label>
          <select
            id="study-subject"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value as SubjectId | "all");
              // Topics belong to a subject, so changing subject must
              // clear a topic that no longer exists in the new scope.
              setTopic("all");
            }}
            className="rounded-md border border-slate-300 bg-white px-2 py-1.5 text-sm dark:border-slate-600 dark:bg-slate-800"
          >
            <option value="all">All subjects</option>
            {SUBJECTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>

          {subject !== "all" && (
            <>
              <label htmlFor="study-topic" className="sr-only">
                Topic
              </label>
              <select
                id="study-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value as TopicId | "all")}
                className="rounded-md border border-slate-300 bg-white px-2 py-1.5 text-sm dark:border-slate-600 dark:bg-slate-800"
              >
                <option value="all">All topics</option>
                {(getSubject(subject)?.topics ?? []).map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name.replace(" System", "")}
                  </option>
                ))}
              </select>
            </>
          )}

          <button
            type="button"
            onClick={start}
            disabled={nextSessionSize === 0}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-slate-900"
          >
            {nextSessionSize === 0 ? "Nothing due" : `Study ${nextSessionSize}`}
          </button>
        </div>

        {/* Mastery bar across the current scope. */}
        <div className="mt-5">
          <div className="flex h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            {(["mastered", "familiar", "learning", "new"] as Mastery[]).map((band) => {
              const count = stats.byMastery[band];
              if (count === 0) return null;
              return (
                <div
                  key={band}
                  className={MASTERY_TONE[band]}
                  style={{ width: `${(count / stats.total) * 100}%` }}
                  title={`${MASTERY_LABEL[band]}: ${count}`}
                />
              );
            })}
          </div>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
            {(["mastered", "familiar", "learning", "new"] as Mastery[]).map((band) => (
              <li key={band} className="flex items-center gap-1.5">
                <span className={`h-2 w-2 rounded-full ${MASTERY_TONE[band]}`} />
                {MASTERY_LABEL[band]}{" "}
                <span className="tabular-nums">{stats.byMastery[band]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ------------------------------------------------- per-system grid */}
      <div>
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {subject === "all" ? "By subject" : "Topics in this subject"}
        </h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {progress.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => {
                  if (subject === "all") {
                    setSubject(p.id as SubjectId);
                    setTopic("all");
                  } else {
                    setTopic(topic === p.id ? "all" : (p.id as TopicId));
                  }
                }}
                className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors ${
                  topic === p.id
                    ? "border-slate-400 bg-white dark:border-slate-500 dark:bg-slate-900"
                    : "border-slate-200 hover:bg-white dark:border-slate-700 dark:hover:bg-slate-900"
                }`}
              >
                <span
                  aria-hidden
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: p.color }}
                />
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-sm font-medium text-slate-900 dark:text-white">
                      {p.name}
                    </span>
                    <span className="shrink-0 text-xs tabular-nums text-slate-500 dark:text-slate-400">
                      {p.due > 0 ? `${p.due} due` : "clear"}
                    </span>
                  </span>
                  <span className="mt-1.5 flex h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <span
                      className="block h-full bg-emerald-500"
                      style={{ width: `${Math.round(p.known * 100)}%` }}
                    />
                    <span
                      className="block h-full bg-amber-400"
                      style={{ width: `${Math.round(p.learning * 100)}%` }}
                    />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <p>
          Progress is saved in this browser only — it does not follow you to
          another device.{" "}
          <Link href="/explore" className="underline hover:text-slate-900 dark:hover:text-white">
            Explore the model
          </Link>{" "}
          to study something new first.
        </p>
        <button
          type="button"
          onClick={() => {
            if (window.confirm("Erase all study progress? This cannot be undone.")) {
              resetProgress();
            }
          }}
          className="shrink-0 rounded border border-slate-300 px-2 py-1 hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800"
        >
          Reset progress
        </button>
      </div>
    </div>
  );
}
