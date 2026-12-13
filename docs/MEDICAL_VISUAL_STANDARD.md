# MedRig medical visualization standard

Reference direction: user-provided cinematic medical CGI screenshots showing intracardiac anatomy, an intravascular clot and immune-cell activity. Create original or appropriately licensed assets; do not reproduce watermarks or social UI.

## Canonical visual benchmark (mandatory)

Apply across every existing and future subject, module, topic and lesson, not only the examples in the reference board.

| Component | Required visual quality |
|---|---|
| 3D anatomy | Realistic tissue textures, detailed organs and accurate internal structures |
| Illustrations | Cinematic medical CGI with natural biological materials |
| Animations | Realistic movement and detailed biological mechanisms |
| Simulations | Immersive, interactive and scientifically grounded environments |
| Histology | Detailed tissue architecture alongside genuine micrographs |
| Molecular biology | Realistic protein surfaces and molecular interactions |
| Clinical diagrams | Realistic anatomy combined with precise labels and diagnostic graphics |

### Rendering requirements
- High-resolution 3D meshes.
- Physically based rendering (PBR).
- Subsurface scattering for biological tissues.
- Realistic surface textures and reflections.
- Cinematic lighting and depth of field.
- Detailed anatomical cutaways.
- 4K master illustrations and animations where practical.
- Interactive rotation, zoom, isolation and sectional views.
- Optimized rendering for desktop and mobile.

### Completion rule
Evaluate applicable criteria per asset; do not require irrelevant interaction or material effects on a genuine micrograph or diagnostic trace. Keep useful simplified diagrams as accessible supplementary explanations, not substitutes for benchmark-quality assets. Record exceptions with rationale. The supplied visual board is an artistic target, not a validated anatomical source. Benchmark completion requires actual asset evidence, scientific review and device/render verification. An interim vector, primitive, lighting-only improvement or generated image without review is not complete. Consult the visual asset ledger for remaining work.

## Required across existing and new modules
- Organ-level: accurate geometry, sectional anatomy, tissue-specific PBR materials, fine surface detail, restrained wet highlights and physically plausible lighting.
- Cellular level: organic membranes, extracellular matrix, biologically plausible shapes and relative sizes; distinguish illustrative colors and magnification from observed microscopy.
- Molecular level: use experimentally determined structures when applicable; identify schematic representations and avoid inventing structural detail.
- Animations: anatomically plausible motion, validated mechanism and sequence, playback controls, readable captions and reduced-motion alternatives. Label time compression.
- Diagrams: pair realistic sectional illustrations with precise non-overlapping labels; retain accessible schematic alternatives where they clarify a mechanism.
- Simulations: validate physiology separately from graphics; avoid implying that illustrative motion is a quantitative simulation.
- Preserve male/female anatomy views and dedicated organ exploration. Keep mind maps and notes inside modules.

## Asset acceptance gates
1. Record provenance, license, anatomical or scientific references, review status and scale.
2. Review structures, orientation, labels, mechanism and relative sizes before calling an asset medically validated.
3. Prefer detailed real meshes over primitives. Explicitly mark placeholders and conceptual models, never claim they are photorealistic.
4. Use offline ray-traced rendering for cinematic illustrations/video where appropriate; aim for 4K masters and compressed delivery variants. Use PBR glTF for interactive models, with adaptive resolution and texture budgets.
5. Verify mobile and desktop rendering, controls, accessible text, loading behavior and fallback paths. Preserve semantic colors in diagrams and molecular models.
6. Record asset-by-asset completion; a lighting upgrade alone does not satisfy this standard.

## Initial migration priorities
- Cardiovascular: four-chamber cutaway, valves, atrial fibrillation, thrombus formation and embolization.
- Immunology: immune-cell tissue environment, antigen uptake and presentation, vaccine-specific immune mechanisms.
- Extend to all organ systems, pathology, histology, physiology, pharmacology, microbiology, genetics, biochemistry, embryology and biotechnology.
