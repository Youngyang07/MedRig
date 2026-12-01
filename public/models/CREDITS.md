# Model credits

## `medrig-male.glb`

| | |
| --- | --- |
| **Source** | [BodyParts3D](https://lifesciencedb.jp/bp3d/), © The Database Center for Life Science |
| **Licence** | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| **Via** | [Human-Atlas](https://github.com/slorksmo/Human-Atlas) — see its `ATTRIBUTION.md` |
| **Size** | 3.2 MB (from a 68.7 MB source) |

### What was done to it

The upstream model holds 2,249 named anatomical nodes and is ~69 MB — far
too large to send to a student on mobile data. This file is a **derivative**:
the 72 nodes MedRig currently references were extracted, the rest removed,
and the result compressed with `EXT_meshopt_compression`.

The extraction is reproducible — see `docs/ASSETS.md`.

CC BY 4.0 permits this, and requires that the attribution above travels with
the file. It is also shown in the application footer. **Keep both.** If you
replace or extend this model, update this table first.

### Coverage

Entries reference nodes by name through `meshNodes`. 14 of MedRig's anatomy
entries have real geometry; the rest are drawn as approximate primitives and
are labelled in the UI as not being in the model. Structures the upstream
model does not contain at all include the lungs, quadriceps, small intestine
and skull, plus anything microscopic (alveoli, nephron, SA node).
