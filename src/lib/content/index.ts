import type { Entry, Subject, SubjectId, Topic, TopicId } from "@/lib/content-types";

import {addChapters} from "@/lib/content/detailed-chapters";
import { expandSubject } from "@/lib/content/expanded-lessons";
import { pharmacology, pharmacy } from "@/lib/content/drug-sciences";
import { microbiology } from "@/lib/content/microbiology";
import { anatomy } from "@/lib/content/anatomy";
import { biochemistry } from "@/lib/content/biochemistry";
import { biotechnology } from "@/lib/content/biotechnology";
import { genetics } from "@/lib/content/genetics";
import { mbbs } from "@/lib/content/mbbs";
import { nursing } from "@/lib/content/nursing";

/**
 * Every subject MedRig teaches, in syllabus order rather than
 * alphabetical: anatomy first because it underpins the rest, then the
 * molecular subjects in the order they are usually taught.
 */
export const SUBJECTS: readonly Subject[] = [
  anatomy,
  mbbs,
  nursing,
  biochemistry,
  genetics,
  biotechnology,
  microbiology,
  pharmacology,
  pharmacy,
].map(expandSubject).map(addChapters);

/** Disciplines only — the areas that hold canonical topic content. */
export const DISCIPLINES: readonly Subject[] = SUBJECTS.filter(
  (s) => s.kind === "subject",
);

/** Courses of study, which draw on the disciplines via their pathway. */
export const PROGRAMMES: readonly Subject[] = SUBJECTS.filter(
  (s) => s.kind === "programme",
);

const SUBJECT_BY_ID = new Map<SubjectId, Subject>(SUBJECTS.map((s) => [s.id, s]));

export function getSubject(id: string): Subject | undefined {
  return SUBJECT_BY_ID.get(id as SubjectId);
}

/** All topics across all subjects, flattened. */
export const ALL_TOPICS: readonly Topic[] = SUBJECTS.flatMap((s) => s.topics);

const TOPIC_BY_ID = new Map<TopicId, Topic>(ALL_TOPICS.map((t) => [t.id, t]));

export function getTopic(id: string): Topic | undefined {
  return TOPIC_BY_ID.get(id as TopicId);
}

/** All entries across all subjects, flattened. */
export const ALL_ENTRIES: readonly Entry[] = ALL_TOPICS.flatMap((t) => t.entries);

const ENTRY_BY_ID = new Map<string, Entry>(ALL_ENTRIES.map((e) => [e.id, e]));

export function getEntry(id: string): Entry | undefined {
  return ENTRY_BY_ID.get(id);
}

/** Topics belonging to one subject. */
export function topicsOf(subject: SubjectId): Topic[] {
  return getSubject(subject)?.topics ?? [];
}

/** Entries belonging to one subject. */
export function entriesOf(subject: SubjectId): Entry[] {
  return topicsOf(subject).flatMap((t) => t.entries);
}

/**
 * Entries that can be drawn in the 3D viewer.
 *
 * Driven by the presence of a `placement` rather than by subject, so a
 * future non-anatomy entry with a body location would simply appear.
 */
export function placedEntries(topic: Topic): Entry[] {
  return topic.entries.filter((e) => e.placement !== undefined);
}

/**
 * Case-insensitive search over name, alternative name and summary,
 * across every subject.
 *
 * Deliberately simple substring matching: the corpus is small enough
 * that a fuzzy index would add a dependency and a ranking surprise for
 * no measurable gain. Revisit if the entry count passes a few hundred.
 */
export function searchEntries(query: string): Entry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return ALL_ENTRIES.filter((e) =>
    [e.name, e.latin ?? "", e.summary].some((field) => field.toLowerCase().includes(q)),
  );
}

export { anatomy, biochemistry, biotechnology, genetics, mbbs, nursing, microbiology, pharmacology, pharmacy };
