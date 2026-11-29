# Upstream sources: what we use and what we don't

MedRig writes its own content and code. This file records which external
projects were evaluated as sources and why each was ruled out, so the
question does not get reopened every time someone finds one of them.

**Nothing in this list has been copied into MedRig.** All anatomy and
physiology text, all quiz items, and all application code here are
original work.

## Ruled out

| Source | Reason |
| ------ | ------ |
| **SirwanAfifi** — code | No licence at all. Code without a licence is "all rights reserved" by default; copying it is not permitted regardless of it being public. |
| **Z-Anatomy** — models | Share-alike licence. Incorporating the models would oblige MedRig's own data to be released under that licence too. |
| **authorOd** — models | Share-alike, same reason as above. |
| **SirwanAfifi** — models | Share-alike, same reason as above (and the code is separately unlicensed). |
| **Kevin-Mattheus-Moerman / BodyParts3D** | Older than the BodyParts3D revision MedRig already works from. Nothing to gain. |
| **open-twin-xr** — VR features | A separate tool with its own scope, and it would need its own model set. Out of scope here. |
| **PrejudiceNeutrino** — study features | MedRig's own Study room covers this role. Their learning pages are a large React app and porting them would be a big piece of separate work. Built natively instead — see below. No licence needed from them. |

## Why share-alike is disqualifying here

Several of the model sets above are under copyleft / share-alike terms.
Bundling them would propagate those terms to MedRig's anatomy and
physiology content — the part of this project that is genuinely original
and that we want to keep freely licensable. Avoiding that constraint is
worth more than the head start the meshes would give.

If meshes are added later, they must be public domain or permissively
licensed. `docs/ASSETS.md` has the technical requirements and
`public/models/CREDITS.md` is where each asset's source and licence gets
recorded.

## Built natively instead

- **Study room** (`/study`) — spaced-repetition study sessions over
  MedRig's own structures and questions. Written from scratch; see
  `src/lib/study/`. This is the replacement for porting
  PrejudiceNeutrino's learning pages.
