# Model credits

## `medrig-male.glb` and `medrig-female.glb`

| | |
| --- | --- |
| **Source** | [BodyParts3D](https://lifesciencedb.jp/bp3d/), © The Database Center for Life Science |
| **Licence** | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| **Via** | [Human-Atlas](https://github.com/slorksmo/Human-Atlas) — see its `ATTRIBUTION.md` |
| **Sizes** | male 3.2 MB (from 68.7 MB) · female 2.3 MB (from 65.2 MB) |

### What was done to them

Each upstream file is ~65-69 MB and holds well over a thousand named
anatomical nodes — far too large to send to a student on mobile data.
These are **derivatives**: the nodes MedRig references were extracted,
the rest removed, and the result compressed with
`EXT_meshopt_compression`. Reproducible — see `docs/ASSETS.md`.

CC BY 4.0 permits this and requires that the attribution above travels
with the files. It is also shown in the application footer. **Keep
both.** If you replace or extend a model, update this table first.

### The two models are not a matched pair

They are different datasets with different naming and different
coverage, not one body in two sexes. Entries therefore carry a separate
node list per model (`meshNodes.male`, `meshNodes.female`), and the
viewer falls back to an approximate primitive — labelled as such — where
a model lacks a structure.

| | Male | Female |
| --- | --- | --- |
| Nodes upstream | 2,249 | 1,238 |
| Nodes kept | 72 | 44 |
| Entries with geometry | 14 | 6 |
| Strong coverage | heart and valves, muscles, arteries, viscera | brain, bones, urinary tract |
| Notably absent | lungs, quadriceps, small intestine, skull | heart, trachea, diaphragm, upper-limb muscles, whole liver and stomach |

Female entries: vertebral column, femur, kidney, bladder, aorta,
cerebrum. Cerebellum was deliberately **not** mapped there — the female
model has only the vermis and deep nuclei, and labelling those as the
whole cerebellum would misinform. The same reasoning keeps liver off
both models' maps while only a caudate lobe or surface impressions
exist.
