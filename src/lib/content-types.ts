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

/**
 * A subject MedRig teaches.
 *
 * Subjects are a separate axis from `LearningLevel`. A nursing student
 * and an MBBS student both study biochemistry; they need it at
 * different depths, not as different subjects. So "MBBS" and "Nursing"
 * are levels, and these are the disciplines each level studies.
 */
export type SubjectId =
  | "anatomy"
  | "biochemistry"
  | "genetics"
  | "biotechnology"
  | "microbiology"
  | "mbbs"
  | "nursing"
  | "pharmacology"
  | "pharmacy";

export const SUBJECT_IDS: readonly SubjectId[] = [
  "anatomy",
  "biochemistry",
  "genetics",
  "biotechnology",
  "microbiology",
  "mbbs",
  "nursing",
  "pharmacology",
  "pharmacy",
] as const;

/**
 * Whether an area is a discipline or a course of study.
 *
 * The dashboard shows all six as peers, which is how students think
 * about them. Underneath, a *subject* is a body of knowledge
 * (biochemistry) and a *programme* is a course that studies several
 * subjects plus material of its own (MBBS). Keeping the distinction
 * lets a programme recommend topics from the subjects rather than
 * duplicating them.
 */
export type AreaKind = "subject" | "programme";

/** Topic ids, grouped by the subject that owns them. */
export type AnatomyTopicId =
  | "skeletal"
  | "muscular"
  | "cardiovascular"
  | "respiratory"
  | "nervous"
  | "digestive"
  | "urinary"
  | "endocrine"
  | "lymphatic"
  | "reproductive"
  | "sense-organs"
  | "integumentary";

export type BiochemistryTopicId =
  | "carbohydrate-metabolism"
  | "enzymes"
  | "proteins"
  | "vitamins";

export type GeneticsTopicId = "molecular-genetics" | "inheritance" | "mutation";

export type BiotechnologyTopicId = "core-techniques" | "genetic-engineering" | "applications";

export type MbbsTopicId = "clinical-foundations" | "pharmacology-basics";

export type NursingTopicId = "fundamentals-of-care" | "medication-administration";

export type MicrobiologyTopicId = "bacteriology" | "virology" | "mycology" | "parasitology" | "microbial-immunology" | "diagnostic-microbiology";

export type DrugScienceTopicId =
  "pharmacology-general" |
  "pharmacology-kinetics" |
  "pharmacology-dynamics" |
  "pharmacology-autonomic" |
  "pharmacology-cardiac" |
  "pharmacology-neural" |
  "pharmacology-endocrine" |
  "pharmacology-respiratory" |
  "pharmacology-renal" |
  "pharmacology-antimicrobial" |
  "pharmacology-gi" |
  "pharmacology-immune" |
  "pharmacology-toxicology" |
  "pharmacology-clinical" |
  "pharmacy-pharmaceutics" |
  "pharmacy-chemistry" |
  "pharmacy-medicinal" |
  "pharmacy-physical" |
  "pharmacy-natural" |
  "pharmacy-biopharmaceutics" |
  "pharmacy-analysis" |
  "pharmacy-microbiology" |
  "pharmacy-industry" |
  "pharmacy-hospital" |
  "pharmacy-clinical" |
  "pharmacy-community" |
  "pharmacy-biotech" |
  "pharmacy-ethics" |
  "pharmacy-safety";

export type ExtendedTopicId = "mbbs-y1-m1" | "mbbs-y1-m2" | "mbbs-y1-m4" | "mbbs-y1-m5" | "mbbs-y1-m6" | "mbbs-y2-m2" | "mbbs-y2-m3" | "mbbs-y2-m5" | "mbbs-y2-m6" | "mbbs-y3-m2" | "mbbs-y3-m3" | "mbbs-y3-m4" | "mbbs-y3-m5" | "mbbs-y3-m6" | "mbbs-y4-m2" | "mbbs-y4-m3" | "mbbs-y4-m4" | "mbbs-y4-m5" | "mbbs-y4-m6" | "mbbs-y5-m2" | "mbbs-y5-m3" | "mbbs-y5-m4" | "mbbs-y5-m5" | "mbbs-y5-m6" | "mbbs-y6-m2" | "mbbs-y6-m3" | "mbbs-y6-m4" | "mbbs-y6-m5" | "mbbs-y6-m6" | "bioinstrumentation" | "biotech-molecular-mechanisms" | "drug-discovery" | "translational-drug-development" | "medical-foundations" | "clinical-transition" | "integrated-physiology" | "clinical-biochemistry" | "clinical-pathology" | "clinical-medicine" | "population-health" | "nursing-adult-health" | "nursing-maternal-child" | "nursing-community" | "lipid-metabolism" | "nitrogen-metabolism" | "nucleotide-metabolism" | "population-genetics" | "genomics-interpretation" | "bioinformatics" | "bioprocess-quality" | "clinical-microbiology";

export type TopicId =
  | ExtendedTopicId
  | DrugScienceTopicId
  | MicrobiologyTopicId
  | AnatomyTopicId
  | BiochemistryTopicId
  | GeneticsTopicId
  | BiotechnologyTopicId
  | MbbsTopicId
  | NursingTopicId;

/**
 * Kept as an alias because anatomy's topics really are body systems,
 * and the 3D viewer reads better in those terms.
 */
export type SystemId = AnatomyTopicId;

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
/** Which anatomical model a set of node names belongs to. */
export type BodyModelId = "male" | "female";

export const BODY_MODELS: readonly { id: BodyModelId; label: string }[] = [
  { id: "male", label: "Male" },
  { id: "female", label: "Female" },
] as const;

export interface Placement {
  position: [number, number, number];
  /** Box/ellipsoid extents in metres. */
  size: [number, number, number];
  /** Euler rotation in radians, applied XYZ. */
  rotation?: [number, number, number];
  /** Primitive used when no mesh asset is supplied. */
  shape?: "box" | "sphere" | "capsule" | "cylinder";
}

/**
 * One studiable item: an anatomical structure, a metabolic pathway, a
 * laboratory technique, an inheritance pattern.
 *
 * The same record serves every subject. Only anatomy entries carry a
 * `placement`, which is what puts them in the 3D viewer; a glycolysis
 * entry simply omits it and appears everywhere else unchanged.
 */
export interface Entry {
  id: string;
  name: string;
  /** Latin / Terminologia Anatomica name, or an alternative name. */
  latin?: string;
  subject: SubjectId;
  topic: TopicId;
  /** One-line summary, used in lists and tooltips. */
  summary: string;
  /** Main teaching text, authored per level. */
  description: LeveledText;
  /** Function — what it does, as opposed to what it is. */
  function?: LeveledText;
  /** Why it matters at the bedside or in the lab. Hidden at school level. */
  clinical?: LeveledText;
  /** Memory aids, mnemonics, exam pointers. */
  mnemonic?: string;
  /**
   * Where this sits in the 3D body. Present only for anatomy entries —
   * the viewer renders exactly those and ignores the rest.
   */
  placement?: Placement;
  /**
   * Node names inside each body model, keyed by model.
   *
   * A model is one file with named Terminologia Anatomica nodes, not a
   * mesh per structure, so an entry points at the nodes that make it up
   * — "Heart" is a group of 19, the deltoid is three parts a side.
   *
   * The two models are different datasets rather than a matched pair,
   * with their own naming and their own coverage, so the lists are kept
   * separately instead of being shared. Where a model has no entry for
   * a structure, the viewer falls back to `placement` and the UI says
   * the shape is approximate.
   */
  meshNodes?: Partial<Record<BodyModelId, string[]>>;
  /**
   * Dedicated organ models from the Anatomy catalogue, keyed by model.
   *
   * These are separate per-organ glTF files carrying far more detail
   * than the whole-body model's node for the same structure — a heart
   * of 22 surfaces rather than one. They are exported from the same
   * source in the same world space, so they drop into the scene at the
   * right place with no transform.
   *
   * A list, because one structure can be several files: "Kidney" is the
   * left and the right. Coverage differs by sex, so an entry can have
   * an organ model for one and not the other, exactly as with
   * `meshNodes`.
   *
   * Precedence when drawing: these, then `meshNodes`, then `placement`.
   */
  organs?: Partial<Record<BodyModelId, string[]>>;
  /** Optional standalone glTF/GLB under `public/models/`, if one exists. */
  mesh?: string;
}

/** A group of related entries within a subject, plus its own overview. */
export interface Topic {
  id: TopicId;
  name: string;
  latin?: string;
  subject: SubjectId;
  /** Tailwind-friendly hex, used for meshes and UI accents. */
  color: string;
  tagline: string;
  overview: LeveledText;
  entries: Entry[];
}

/** One area of the dashboard: a discipline, or a course of study. */
export interface Subject {
  id: SubjectId;
  name: string;
  /** Short label for nav and chips. */
  short: string;
  /** Discipline or course. Both appear as peers on the dashboard. */
  kind: AreaKind;
  tagline: string;
  overview: LeveledText;
  /** Accent colour for the area as a whole. */
  color: string;
  /** True when the area's entries are placed in the 3D body model. */
  hasModel: boolean;
  topics: Topic[];
  /**
   * For a programme: topics from other subjects that it draws on.
   * Rendered as a reading pathway rather than copied, so there is one
   * canonical version of every topic.
   */
  pathway?: { subject: SubjectId; topics: TopicId[]; note: string }[];
}

/**
 * Anatomy keeps its own vocabulary: a topic there is a body system and
 * an entry is a structure. These aliases let the viewer and the anatomy
 * content read naturally without forking the model.
 */
export type BodySystem = Topic;
export type Structure = Entry;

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
  subject: SubjectId;
  topic: TopicId;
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
  subject: SubjectId;
  topic: TopicId;
  /** Levels this question is appropriate for. */
  levels: LearningLevel[];
  prompt: string;
  options: string[];
  /** Index into `options`. */
  answer: number;
  explanation: string;
}
