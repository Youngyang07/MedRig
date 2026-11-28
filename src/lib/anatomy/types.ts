/**
 * Core domain types for MedRig.
 *
 * MedRig serves three audiences at once, and the only thing that really
 * changes between them is depth, not subject matter. A high-school
 * biology student and an MBBS student both study the left ventricle;
 * one needs "the strongest pumping chamber", the other needs wall
 * thickness, coronary supply and the clinical consequence of hypertrophy.
 * So content is authored once per structure, with one body of text per
 * `LearningLevel`, instead of being forked into three separate courses.
 */

/** Study level. Drives the depth of every description and quiz item. */
export type LearningLevel = "school" | "nursing" | "mbbs";

export const LEARNING_LEVELS: readonly LearningLevel[] = [
  "school",
  "nursing",
  "mbbs",
] as const;

export const LEVEL_META: Record<
  LearningLevel,
  { label: string; short: string; audience: string }
> = {
  school: {
    label: "High School",
    short: "School",
    audience: "Classes 9-12 biology — the big picture and correct vocabulary.",
  },
  nursing: {
    label: "Nursing",
    short: "Nursing",
    audience:
      "GNM / B.Sc Nursing — structure tied to assessment, vitals and patient care.",
  },
  mbbs: {
    label: "MBBS",
    short: "MBBS",
    audience:
      "First-year MBBS — full descriptive anatomy, relations, and clinical correlates.",
  },
};

/** The body systems MedRig covers. */
export type SystemId =
  | "skeletal"
  | "muscular"
  | "cardiovascular"
  | "respiratory"
  | "nervous"
  | "digestive"
  | "urinary";

/**
 * Text authored at each level for one structure.
 *
 * `school` is always required so every structure is usable by the
 * broadest audience; the deeper levels fall back to the one above when
 * a topic genuinely does not need extra depth.
 */
export interface LeveledText {
  school: string;
  nursing?: string;
  mbbs?: string;
}

/** Resolve leveled text, falling back toward the school text. */
export function atLevel(text: LeveledText, level: LearningLevel): string {
  if (level === "mbbs") return text.mbbs ?? text.nursing ?? text.school;
  if (level === "nursing") return text.nursing ?? text.school;
  return text.school;
}

/**
 * Where a structure sits in the 3D scene.
 *
 * Coordinates are in a body-space metre-ish scale: +Y is superior (up),
 * +X is the subject's left, +Z is anterior (toward the viewer). A whole
 * adult body spans roughly y = 0 (soles) to y = 1.75 (vertex), so these
 * numbers read as real anatomical positions rather than arbitrary units.
 */
export interface Placement {
  position: [number, number, number];
  /** Box/ellipsoid extents in metres. */
  size: [number, number, number];
  /** Euler rotation in radians, applied XYZ. */
  rotation?: [number, number, number];
  /** Primitive used when no mesh asset is supplied. */
  shape?: "box" | "sphere" | "capsule" | "cylinder";
}

/** One named anatomical structure. */
export interface Structure {
  id: string;
  name: string;
  /** Latin / Terminologia Anatomica name, shown at nursing level and above. */
  latin?: string;
  system: SystemId;
  /** One-line summary, used in lists and tooltips. */
  summary: string;
  /** Main teaching text, authored per level. */
  description: LeveledText;
  /** Function — what it does, as opposed to what it is. */
  function?: LeveledText;
  /** Why it matters at the bedside. Shown at nursing and MBBS levels. */
  clinical?: LeveledText;
  /** Memory aids, mnemonics, exam pointers. */
  mnemonic?: string;
  placement: Placement;
  /**
   * Optional path to a glTF/GLB mesh under `public/models/`. When present
   * the viewer loads it instead of drawing the `placement` primitive.
   * See `docs/ASSETS.md` for the asset pipeline.
   */
  mesh?: string;
}

/** A body system: a group of structures plus its own overview. */
export interface BodySystem {
  id: SystemId;
  name: string;
  latin?: string;
  /** Tailwind-friendly hex, used for meshes and UI accents. */
  color: string;
  tagline: string;
  overview: LeveledText;
  structures: Structure[];
}

/* -------------------------------------------------------------------------
 * Physiology modules
 * ---------------------------------------------------------------------- */

/**
 * One step of a physiological process.
 *
 * Physiology is a sequence, not a diagram, so a module is modelled as
 * ordered steps the learner can scrub through. `at` lets a step be
 * pinned to a point on the module's timeline (e.g. ms into a cardiac
 * cycle), which the player uses to drive its animation.
 */
export interface PhysiologyStep {
  id: string;
  title: string;
  detail: LeveledText;
  /** Position on the module timeline, 0-1. */
  at: number;
  /** Structures lit up during this step. */
  highlights?: string[];
  /** Numeric readouts to display, e.g. pressures or volumes. */
  readouts?: Record<string, string>;
}

export interface PhysiologyModule {
  id: string;
  name: string;
  system: SystemId;
  tagline: string;
  overview: LeveledText;
  /** Minimum level at which this module is shown. */
  minLevel: LearningLevel;
  steps: PhysiologyStep[];
}

/* -------------------------------------------------------------------------
 * Assessment
 * ---------------------------------------------------------------------- */

export interface QuizQuestion {
  id: string;
  system: SystemId;
  /** Levels this question is appropriate for. */
  levels: LearningLevel[];
  prompt: string;
  options: string[];
  /** Index into `options`. */
  answer: number;
  explanation: string;
}
