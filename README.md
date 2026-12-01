# MedRig

A dynamic education platform for the life sciences, built on **3D models
and simulations**, for **high school biology, nursing, and MBBS
students**.

Rotate a real 3D body and open any organ; run a physiological process
one phase at a time while the model follows along; then keep what you
learned with spaced-repetition revision. Covers **anatomy & physiology,
biochemistry, genetics and biotechnology**, with every topic written at
three levels.

The same material, explained at the depth your course needs. A Class 12
student reading about the left ventricle gets "the strongest chamber,
pumps blood to the whole body". A nursing student gets stroke volume and
what left-sided failure sounds like at the bases. An MBBS student gets
wall thickness, Laplace's law and concentric hypertrophy.

> **Subjects and levels are separate axes.** Biochemistry, genetics and
> biotechnology are *subjects*; MBBS and Nursing are *courses*, modelled
> as study **levels**. A nursing student studies biochemistry at nursing
> depth, and an MBBS student studies the same topic at MBBS depth —
> rather than each course getting its own duplicated content.

> **For study only.** MedRig is an educational tool, not a clinical
> reference. It must not be used to diagnose or treat anyone. The 3D
> models are simplified teaching representations, not anatomically exact
> reconstructions.

## What's in it

| Area           | What it does                                                                                     |
| -------------- | ------------------------------------------------------------------------------------------------ |
| **Subjects**   | Read any subject topic by topic, at your level                                                     |
| **3D Body**    | Rotate a 3D body, toggle systems on and off, click any structure to read about it (anatomy)        |
| **Physiology** | Step through processes — the cardiac cycle, gas exchange, nephron function — with the model following along |
| **Study room** | Spaced-repetition revision: cards come back just before you would forget them, with progress per system |
| **Quiz**       | Self-test, filtered to your level, with an explanation on every answer                             |

**Anatomy & Physiology** — skeletal, muscular, cardiovascular,
respiratory, nervous, digestive, urinary. The only subject with a 3D
model.
**Biochemistry** — carbohydrate metabolism, enzymes, proteins & amino
acids, vitamins & cofactors.
**Genetics** — molecular genetics, inheritance patterns, mutation &
chromosomal disorders.
**Biotechnology** — core laboratory techniques, genetic engineering,
therapeutic applications.

## Three study levels

Pick a level once and it follows you across the app (stored locally, and
synced between open tabs).

- **High School** — Classes 9–12 biology: the big picture and correct vocabulary.
- **Nursing** — GNM / B.Sc Nursing: structure tied to assessment, vitals and patient care.
- **MBBS** — First-year MBBS: full descriptive anatomy, relations, and clinical correlates.

Latin and alternative names appear from nursing level up. Clinical- and
lab-relevance sections are hidden at school level, where bedside
correlates would be noise.

## The Study room

Revision, not just reference. `/study` builds short sessions from
MedRig's own content and schedules each item with a compact SM-2
variant:

- **Recall cards** show a structure's name and ask you to say what you
  know before revealing it — you grade yourself *Again / Hard / Good /
  Easy*.
- **Quiz cards** are multiple choice and mark themselves.
- Sessions mix both, because recognising option B is not the same skill
  as recalling the thing cold.
- Getting something wrong brings it back **later in the same session**,
  not tomorrow — the second look is where the correction sticks.
- New material is capped per session, so a first sitting is a handful of
  cards rather than forty.

Progress, streaks and per-system mastery are stored in your browser.
There is no account: nothing leaves your device, and equally nothing
follows you to another one.

The scheduler (`src/lib/study/scheduler.ts`) is pure and clock-injected,
so its behaviour is directly testable.

## Running it

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000.

```bash
npm run build && npm start
```

```bash
npm run typecheck && npm run lint
```

## How it's built

- **Next.js 16** (App Router) with **React 19** and TypeScript
- **React Three Fiber** / **three.js** for the 3D viewer
- **Tailwind CSS v4**
- No database and no API — all content is typed data compiled into the
  bundle, so every page is statically rendered and the app works offline
  once loaded.

```
src/
  lib/content-types.ts  Domain types: Subject, Topic, Entry, PhysiologyModule…
  lib/content/
    index.ts            All subjects, with lookup and search helpers
    anatomy.ts          Anatomy subject (wraps the body-system files)
    biochemistry.ts     Biochemistry topics and entries
    genetics.ts         Genetics topics and entries
    biotechnology.ts    Biotechnology topics and entries
    physiology.ts       Step-by-step physiology modules
    quiz.ts             Question bank + level/subject filtering
  lib/anatomy/systems/  One file per body system (anatomy content + 3D placement)
  lib/study/
    scheduler.ts        Spaced repetition (SM-2 variant), pure + testable
    store.ts            Review history, streaks; localStorage-backed
    session.ts          Builds a session from due cards
    clock.ts            "Now" as an external store (see note below)
  lib/level-store.ts    Study level, persisted and synced across tabs
  components/viewer/    React Three Fiber scene (client-only)
  components/ui/        Explorer, module player, study room, quiz
  app/                  Routes
docs/ASSETS.md          How to add real 3D meshes
docs/UPSTREAM.md        External sources evaluated, and why each was ruled out
```

### Client state is modelled as external stores

Study level, study progress and the current time all live outside React
and are read with `useSyncExternalStore`. That keeps server rendering
safe, syncs open tabs, and — for the clock — avoids baking a build-time
timestamp into a prerendered page. `src/lib/study/clock.ts` explains why
`Date.now()` cannot simply be called during render here.

### Content lives in data, not components

Every structure is one object with `description`, `function` and
`clinical` text authored per level. Adding a structure means adding an
entry to a system file — no component changes:

```ts
{
  id: "sa-node",
  name: "Sinoatrial Node",
  latin: "Nodus sinuatrialis",
  system: "cardiovascular",
  summary: "The heart's natural pacemaker, in the right atrial wall.",
  description: { school: "…", nursing: "…", mbbs: "…" },
  clinical:    { school: "", nursing: "…", mbbs: "…" },
  placement:   { position: [0.075, 1.3, 0.03], size: [0.016, 0.016, 0.016] },
}
```

Deeper levels fall back to the one above when a topic needs no extra
depth, so only `school` is mandatory.

### The 3D models

Anatomy structures are currently drawn as primitives placed in real
anatomical coordinates (`+X` = subject's left, `+Y` = up, `+Z` = anterior; the
figure spans y = 0 to 1.75). The viewer already supports glTF assets —
set `mesh` on a structure and it loads instead of the primitive.

**See [`docs/ASSETS.md`](docs/ASSETS.md)** for the coordinate system,
size budgets, and licensing notes before adding meshes.

## Contributing content

Clinical accuracy matters more than volume here — students will revise
from this. When adding or editing content:

- Write all three levels, or write `school` and let the others fall back.
- Keep MBBS text specific: name the artery, the level, the classification.
- Put anything that is only true at the bedside in `clinical`, not `description`.
- Add a `mnemonic` when there is a genuinely standard one; don't invent them.
- Add at least one quiz question per new structure, with an explanation
  that teaches rather than just confirming.

## Content and licensing

All anatomy and physiology text, all quiz items and all code here are
original. Several external model sets and apps were evaluated as
sources and ruled out — unlicensed code, or share-alike terms that would
propagate to MedRig's own content. **[`docs/UPSTREAM.md`](docs/UPSTREAM.md)**
records each decision so it does not have to be re-argued.

Any mesh added later must be public domain or permissively licensed; see
[`docs/ASSETS.md`](docs/ASSETS.md).

## Status

Early. Four subjects, 17 topics, 44 entries, 3 physiology modules and 29
quiz questions — enough to revise from, not yet enough to cover a whole
paper. Next up: more entries per topic, physiology-style step modules for
the molecular subjects, real anatomical meshes, and getting the
MBBS-level clinical text reviewed by a subject-matter expert before
students lean on it.
