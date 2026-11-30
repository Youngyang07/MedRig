import { ALL_ENTRIES, SUBJECTS, getSubject, getTopic } from "@/lib/content";
import { selectQuestions } from "@/lib/content/quiz";
import type {
  Entry,
  LearningLevel,
  QuizQuestion,
  SubjectId,
  TopicId,
} from "@/lib/content-types";
import { isDue, mastery, type ItemState, type Mastery } from "@/lib/study/scheduler";
import { getItemState, getSnapshot, type StudyData } from "@/lib/study/store";

/**
 * Builds a study session from MedRig's own content.
 *
 * Two card kinds, because recall and recognition are different skills:
 * a *recall* card shows a structure's name and asks the learner to say
 * what they know before revealing it (self-graded), while a *quiz* card
 * is multiple choice and grades itself. A session mixes both so a
 * student cannot coast on recognising option B.
 */

export type StudyCard =
  | { id: string; kind: "recall"; entry: Entry }
  | { id: string; kind: "quiz"; question: QuizQuestion };

export const recallId = (entryId: string) => `structure:${entryId}`;
export const quizId = (questionId: string) => `quiz:${questionId}`;

export interface SessionScope {
  level: LearningLevel;
  /** Undefined means every subject. */
  subject?: SubjectId;
  /** Narrow further to one topic within that subject. */
  topic?: TopicId;
  /** Maximum cards in one sitting. */
  limit?: number;
}

/**
 * Every card available in a scope, before due-filtering.
 *
 * Subject-agnostic: a recall card works the same whether the entry is
 * the left ventricle or glycolysis, which is what lets one study
 * engine serve the whole platform.
 */
export function cardPool({ level, subject, topic }: SessionScope): StudyCard[] {
  const entries = ALL_ENTRIES.filter(
    (e) => (!subject || e.subject === subject) && (!topic || e.topic === topic),
  );
  const recall: StudyCard[] = entries.map((entry) => ({
    id: recallId(entry.id),
    kind: "recall",
    entry,
  }));
  const quiz: StudyCard[] = selectQuestions({ level, subject, topic }).map((question) => ({
    id: quizId(question.id),
    kind: "quiz",
    question,
  }));
  return [...recall, ...quiz];
}

export interface ScheduledCard {
  card: StudyCard;
  state: ItemState;
  isNew: boolean;
}

/**
 * The cards to study right now.
 *
 * Overdue items come first — they are the ones closest to being
 * forgotten — and new material is interleaved after them rather than
 * front-loaded, so a session always starts by shoring up what is
 * already half-known.
 */
export function buildSession(
  data: StudyData,
  scope: SessionScope,
  now: number,
): ScheduledCard[] {
  const limit = scope.limit ?? 15;

  const scheduled = cardPool(scope).map((card) => {
    const state = getItemState(data, card.id, now);
    return { card, state, isNew: state.lastReviewed === null };
  });

  const due = scheduled.filter((s) => isDue(s.state, now));
  const reviews = due
    .filter((s) => !s.isNew)
    .sort((a, b) => a.state.due - b.state.due);
  const fresh = due.filter((s) => s.isNew);

  // Cap new material so a first session is not 40 unseen cards.
  const newAllowance = Math.max(0, Math.min(fresh.length, Math.ceil(limit / 2)));
  return [...reviews, ...fresh.slice(0, newAllowance)].slice(0, limit);
}

/**
 * Start a session from current storage and the current time.
 *
 * Exists so the component never has to read the clock or the store
 * during render; it just calls this from an event handler.
 */
export function startSession(scope: SessionScope, now: number = Date.now()): ScheduledCard[] {
  return buildSession(getSnapshot(), scope, now);
}

/**
 * How many cards a session would actually contain.
 *
 * Not the same as the limit: new material is capped, so a first sitting
 * on fresh content is shorter than the limit suggests. The button label
 * uses this so it never promises more cards than it delivers.
 */
export function plannedSessionSize(
  data: StudyData,
  scope: SessionScope,
  now: number,
): number {
  return buildSession(data, scope, now).length;
}

export interface ScopeStats {
  total: number;
  due: number;
  byMastery: Record<Mastery, number>;
}

/** Counts for the progress panel. */
export function scopeStats(
  data: StudyData,
  scope: SessionScope,
  now: number,
): ScopeStats {
  const byMastery: Record<Mastery, number> = {
    new: 0,
    learning: 0,
    familiar: 0,
    mastered: 0,
  };
  let due = 0;

  const pool = cardPool(scope);
  for (const card of pool) {
    const state = getItemState(data, card.id, now);
    byMastery[mastery(state)] += 1;
    if (isDue(state, now)) due += 1;
  }

  return { total: pool.length, due, byMastery };
}

export interface GroupProgress {
  id: string;
  name: string;
  color: string;
  total: number;
  due: number;
  /** Share of items at `familiar` or better, 0-1. */
  known: number;
  /** Share of items seen at least once but not yet familiar, 0-1. */
  learning: number;
}

function groupProgress(
  data: StudyData,
  scope: SessionScope,
  now: number,
  meta: { id: string; name: string; color: string },
): GroupProgress {
  const stats = scopeStats(data, scope, now);
  const known = stats.byMastery.familiar + stats.byMastery.mastered;
  return {
    ...meta,
    total: stats.total,
    due: stats.due,
    known: stats.total === 0 ? 0 : known / stats.total,
    learning: stats.total === 0 ? 0 : stats.byMastery.learning / stats.total,
  };
}

/** Progress for every subject, for the overview grid. */
export function subjectProgress(
  data: StudyData,
  level: LearningLevel,
  now: number,
): GroupProgress[] {
  return SUBJECTS.map((subject) =>
    groupProgress(
      data,
      { level, subject: subject.id },
      now,
      { id: subject.id, name: subject.name, color: subject.color },
    ),
  );
}

/** Progress for every topic within one subject. */
export function topicProgress(
  data: StudyData,
  level: LearningLevel,
  subject: SubjectId,
  now: number,
): GroupProgress[] {
  return (getSubject(subject)?.topics ?? []).map((topic) =>
    groupProgress(
      data,
      { level, subject, topic: topic.id },
      now,
      { id: topic.id, name: topic.name.replace(" System", ""), color: topic.color },
    ),
  );
}

/** Display name for a card's topic, used in session headers. */
export function cardTopicName(card: StudyCard): string {
  const id = card.kind === "recall" ? card.entry.topic : card.question.topic;
  return getTopic(id)?.name.replace(" System", "") ?? "";
}
