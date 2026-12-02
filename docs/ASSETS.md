# 3D model assets

## What ships today

Two models ship, both derived from **BodyParts3D** (CC BY 4.0):
`medrig-male.glb` (3.2 MB) and `medrig-female.glb` (2.3 MB). The viewer
has a Male/Female toggle; only the default is preloaded, and the other
is fetched when first selected.

They are **different datasets, not a matched pair** — different naming,
different coverage. 14 entries have male geometry, 6 have female. Where
a model lacks a structure the entry falls back to its primitive and the
UI says so, naming the model. See `public/models/CREDITS.md` for the
coverage table and the attribution, which the licence requires you
keep.

### How an entry finds its geometry

The model is **one file with named nodes**, not a mesh per structure, so
an entry lists the node names that make it up:

```ts
{
  id: "femur",
  meshNodes: {
    male: ["Left femur", "Right femur"],
    female: ["Femur (left)", "Femur (right)"],
  },
  placement: { /* still used where a model has neither */ },
}
```

Omit a model's key when it genuinely does not contain the structure.
Do **not** map a near-miss: labelling `"Cerebellar vermis"` as the
cerebellum, or `"Caudate lobe of liver"` as the liver, is worse for a
medical student than an honest placeholder.

Names are Terminologia Anatomica, as the source uses them. Lookup is
normalised (case, spaces, punctuation), because **three.js sanitises
glTF node names when it builds the scene graph** — "Fifth lumbar
vertebra" in the file becomes `Fifth_lumbar_vertebra` in the scene. Match
on the raw name and every multi-word structure silently fails to render.

### Regenerating the model

The upstream file is ~69 MB with 2,249 nodes. `scripts/extract-model.mjs`
keeps only the nodes listed in `scripts/model-nodes.json`, prunes the
orphans and compresses with `EXT_meshopt_compression` (chosen over Draco
because it decodes far faster on the phones students actually use):

```bash
node scripts/extract-model.mjs <male-source.glb> public/models/medrig-male.glb scripts/model-nodes.json
```

```bash
node scripts/extract-model.mjs <female-source.glb> public/models/medrig-female.glb scripts/model-nodes-female.json
```

It reports how many requested names matched, so a typo in a node name
surfaces as `missing` rather than as a structure that quietly never
appears. Add a name to `model-nodes.json`, re-run, then reference it from
an entry's `meshNodes`.

### What the model does not contain

Lungs, quadriceps, small intestine and skull are absent upstream, as is
anything microscopic (alveoli, nephron, SA node). Those entries keep
their primitives and show an "approximate shape" note. Do not map them to
a near-miss node — labelling the caudate lobe as "Liver" would be worse
than a placeholder.

## The coordinate system

All placements use a body-space metre scale:

| Axis | Direction            |
| ---- | -------------------- |
| `+X` | the subject's **left** |
| `+Y` | superior (up)        |
| `+Z` | anterior (forward)   |

The figure spans roughly `y = 0` (soles) to `y = 1.75` (vertex), so a
structure's `position` reads as a real anatomical height. The heart sits
at about `y = 1.24`, the kidneys at `y = 1.00`, the bladder at `y = 0.84`.

The default camera looks at the subject from the front, so **the
subject's right appears on the viewer's left** — the convention every
anatomy atlas uses. Do not flip it.

## Adding a real mesh

1. Export the structure as **glTF 2.0 binary (`.glb`)**, Y-up, in metres.
2. Place it at `public/models/<system>/<structure-id>.glb`.
3. Set `mesh` on that structure in `src/lib/anatomy/systems/<system>.ts`:

   ```ts
   {
     id: "heart",
     name: "Heart",
     // ...
     mesh: "/models/cardiovascular/heart.glb",
     placement: { position: [0.03, 1.24, 0.04], size: [0.12, 0.13, 0.09] },
   }
   ```

That is the whole change. `AnatomyScene` detects `mesh` and loads the
asset through `useGLTF`, falling back to the primitive while it streams
in. `placement.position` and `placement.rotation` still apply, and
`placement.size` becomes the scale — so if your mesh is already exported
at life size, set `size` to `[1, 1, 1]`.

### Keep meshes small

Students on mobile data are the target audience. Budget roughly:

- **under 400 KB** per structure after Draco compression,
- **under 20k triangles** for a mid-size organ,
- textures at 1024px or less, or none at all — the scene is lit with
  plain directional lights and flat colour reads fine.

Run assets through `gltf-transform optimize` before committing.

### Do not add runtime CDN dependencies

An earlier version used drei's `<Environment preset="city">`, which
downloads a multi-megabyte HDR from a public CDN at runtime. It crashed
the renderer whenever the fetch failed and added seconds to first paint
on a slow connection. The scene is now lit entirely with local lights.
If you want image-based lighting, commit the `.hdr` to `public/` and
load it from there.

## The Anatomy organ catalogue

Besides the two whole-body models in `public/models/`, the repository
carries the published site's per-organ catalogue in `anatomy/`: 122
glTF files, 58 female and 64 male, exported from the same source and
listed in `anatomy/catalog.js`.

They are in the body's own world space — `anatomy/male/skin.glb` spans
y 0 to 1.719, and `male/heart.glb` sits at y 1.252 to 1.358 — so they
drop into the scene at the right place with no transform.

An entry opts in through `organs`, a list of catalogue ids per model,
and the viewer then prefers them over the body model's nodes and over
the approximate primitive. Map only exact matches: the catalogue's
`brain` is not the app's `cerebrum`, and an organ has no file for a
part of itself, so `sa-node`, `alveoli` and `nephron` stay primitives.
Mislabelled anatomy is worse than an honest approximation.

`public/anatomy` is staged from `anatomy/` at build time by
`scripts/stage-anatomy.mjs`, which `prebuild` and `predev` run. The
catalogue stays at the repository root because the files total 122 MB
and committing a second copy under `public/` would double the
repository; the published site serves them from `/anatomy` either way.

It used to be a tracked symlink, which Vercel cannot deploy: it copies
`public/` into the build output, and a symlink pointing outside that
directory resolves to copying a directory into itself —
`Cannot copy '../anatomy' to a subdirectory of itself`. `public/anatomy`
is therefore gitignored and generated, never committed.

These exports are **not** meshopt-compressed, unlike the body models:
fetching every mapped organ at once would add 6 MB to the male view and
9 MB to the female. The viewer therefore loads an organ only when its
structure is selected or highlighted by a physiology step. If you ever
compress them, that gate can go.

Run `npx tsx scripts/check-organs.ts` after editing any `organs`
mapping. It fails on a file that does not exist and on any entry that
would be drawn twice or not at all.

## Licensing

Any anatomical mesh added here must have a licence compatible with this
project and with redistribution. Record the source and licence of every
asset in `public/models/CREDITS.md` as you add it. Public-domain and
CC-BY sources (BodyParts3D, Z-Anatomy, Open Anatomy Project) are usually
the practical options; most commercial atlas meshes are not
redistributable.
