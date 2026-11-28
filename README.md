# MedRig

An interactive 3D human anatomy and physiology atlas for **high school
biology, nursing, and MBBS students**.

The same body, the same structures — explained at the depth your course
needs. A Class 12 student reading about the left ventricle gets "the
strongest chamber, pumps blood to the whole body". A nursing student gets
stroke volume and what left-sided failure sounds like at the bases. An
MBBS student gets wall thickness, Laplace's law and concentric
hypertrophy.

> **For study only.** MedRig is an educational tool, not a clinical
> reference. It must not be used to diagnose or treat anyone. The 3D
> models are simplified teaching representations, not anatomically exact
> reconstructions.

## What's in it

| Area           | What it does                                                                                     |
| -------------- | ------------------------------------------------------------------------------------------------ |
| **Explore**    | Rotate a 3D body, toggle systems on and off, click any structure to read about it                  |
| **Physiology** | Step through processes — the cardiac cycle, gas exchange, nephron function — with the model following along |
| **Quiz**       | Self-test, filtered to your level, with an explanation on every answer                             |

Seven systems: skeletal, muscular, cardiovascular, respiratory, nervous,
digestive, urinary.

## Three study levels

Pick a level once and it follows you across the app (stored locally, and
synced between open tabs).

- **High School** — Classes 9–12 biology: the big picture and correct vocabulary.
- **Nursing** — GNM / B.Sc Nursing: structure tied to assessment, vitals and patient care.
- **MBBS** — First-year MBBS: full descriptive anatomy, relations, and clinical correlates.

Latin names appear from nursing level up. Clinical-relevance sections are
hidden at school level, where bedside correlates would be noise.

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
  lib/anatomy/
    types.ts            Domain types: Structure, BodySystem, PhysiologyModule…
    systems/            One file per body system — the anatomy content
    physiology.ts       Step-by-step physiology modules
    quiz.ts             Question bank + level filtering
  lib/level-store.ts    Study level, persisted and synced across tabs
  components/viewer/    React Three Fiber scene (client-only)
  components/ui/        Explorer, module player, quiz, level switcher
  app/                  Routes
docs/ASSETS.md          How to add real 3D meshes
```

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

Structures are currently drawn as primitives placed in real anatomical
coordinates (`+X` = subject's left, `+Y` = up, `+Z` = anterior; the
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

## Status

Early. The content covers 20 structures, 3 physiology modules and 16
quiz questions — enough to use, not yet enough to revise a whole paper
from. Next up: more structures per system, real anatomical meshes, and
progress tracking.
