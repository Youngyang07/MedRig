# 3D model assets

## What ships today

MedRig currently draws every structure from **simple primitives** —
spheres, capsules, boxes and cylinders — positioned and scaled in real
anatomical coordinates. Nothing in `public/models/` is required for the
app to run.

This is a deliberate starting point, not an oversight. Accurate
anatomical meshes are large, licensed assets; shipping the app without
them means it is usable, testable and deployable from day one, and that
no one has to negotiate a licence before they can see whether the
teaching content works.

The primitives are **teaching representations, not anatomically exact
reconstructions**, and the footer says so on every page. Keep that
disclaimer until real meshes are in place.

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
