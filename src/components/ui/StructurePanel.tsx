"use client";

import {
  atLevel,
  type BodyModelId,
  type LearningLevel,
  type Structure,
} from "@/lib/content-types";

function Section({
  title,
  body,
  accent,
}: {
  title: string;
  body: string;
  accent?: boolean;
}) {
  if (!body.trim()) return null;
  return (
    <section
      className={
        accent
          ? "rounded-lg border-l-2 border-amber-400 bg-amber-50/70 p-3 dark:border-amber-500 dark:bg-amber-950/25"
          : ""
      }
    >
      <h4 className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {title}
      </h4>
      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{body}</p>
    </section>
  );
}

/**
 * Detail panel for the selected structure.
 *
 * Shows only what the chosen level warrants: the Latin name appears from
 * nursing level up, and the clinical section is hidden entirely at school
 * level, where bedside correlates would be noise rather than learning.
 */
export function StructurePanel({
  structure,
  level,
  accentColor,
  model,
}: {
  structure: Structure;
  level: LearningLevel;
  accentColor: string;
  /** Set when shown beside the 3D viewer, so the note matches what is drawn. */
  model?: BodyModelId;
}) {
  const showLatin = level !== "school" && structure.latin;
  const showClinical = level !== "school" && structure.clinical;

  return (
    <div className="flex flex-col gap-4">
      <header>
        <div className="flex items-start gap-2">
          <span
            aria-hidden
            className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
            style={{ backgroundColor: accentColor }}
          />
          <div>
            <h3 className="text-lg font-semibold leading-tight text-slate-900 dark:text-white">
              {structure.name}
            </h3>
            {showLatin && (
              <p className="text-xs italic text-slate-500 dark:text-slate-400">
                {structure.latin}
              </p>
            )}
            {/* Say exactly what the viewer is showing. Real geometry —
                a catalogue organ, or the body model's own nodes — is
                never disclaimed. Without either, the entry is drawn as
                a primitive if it has a placement, and not drawn at all
                if it has none; claiming an approximate shape in the
                second case would describe something that is not on
                screen. */}
            {model &&
              structure.subject === "anatomy" &&
              !structure.organs?.[model]?.length &&
              !structure.meshNodes?.[model]?.length && (
                <p className="mt-1 text-[11px] text-amber-700 dark:text-amber-400">
                  {structure.placement
                    ? `Shown as an approximate shape — this structure is not in the ${model} model.`
                    : `Not included in the ${model} model — switch models to see it.`}
                </p>
              )}
          </div>
        </div>
      </header>

      {/* "Structure" is right for a body part and wrong for a pathway
          or a technique, so the heading follows the subject. */}
      <Section
        title={structure.subject === "anatomy" ? "Structure" : "What it is"}
        body={atLevel(structure.description, level)}
      />
      {structure.function && (
        <Section title="Function" body={atLevel(structure.function, level)} />
      )}
      {showClinical && structure.clinical && (
        <Section title="Clinical relevance" body={atLevel(structure.clinical, level)} accent />
      )}
      {structure.mnemonic && (
        <section className="rounded-lg bg-slate-100 p-3 dark:bg-slate-800/60">
          <h4 className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Remember it
          </h4>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {structure.mnemonic}
          </p>
        </section>
      )}
    </div>
  );
}
