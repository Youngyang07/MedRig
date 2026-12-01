# 3D model assets

## What ships today

`public/models/medrig-male.glb` (3.2 MB) holds real anatomy derived from
**BodyParts3D** (CC BY 4.0). 14 of MedRig's anatomy entries render from
it; the rest fall back to primitives and are labelled in the UI as
approximate. See `public/models/CREDITS.md` for the attribution, which
the licence requires you keep.

### How an entry finds its geometry

The model is **one file with named nodes**, not a mesh per structure, so
an entry lists the node names that make it up:

```ts
{
  id: "deltoid",
  meshNodes: [
    "Acromial part of left deltoid",
    "Clavicular part of left deltoid",
    "Spinal part of left deltoid",
    // ... and the right side
  ],
  placement: { /* still used if the nodes are missing */ },
}
```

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
node scripts/extract-model.mjs <source.glb> public/models/medrig-male.glb scripts/model-nodes.json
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

## Licensing

Any anatomical mesh added here must have a licence compatible with this
project and with redistribution. Record the source and licence of every
asset in `public/models/CREDITS.md` as you add it. Public-domain and
CC-BY sources (BodyParts3D, Z-Anatomy, Open Anatomy Project) are usually
the practical options; most commercial atlas meshes are not
redistributable.
