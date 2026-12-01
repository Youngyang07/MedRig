# Anatomical data attribution

Your MedRig uses adapted open anatomical data. The application's MIT license does not replace the licenses of the anatomical datasets or fonts.

## BodyParts3D

BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International.

- Database: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/
- Official license: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html
- Downloads: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html
- Source used: BodyParts3D 4.0, IS-A polygon mesh dataset `isa_BP3D_4.0_obj_99.zip` and associated structure metadata.

The official database license page specifies CC BY 4.0. The downloaded 4.0 OBJ archive contains historical CC BY-SA 2.1 Japan comments; this distribution uses the current license stated by the database's official licensor, linked above. The geometry supplies the base body, skeleton, muscles, vessels, nerves, and organs. Meshes have been cleaned, welded, deduplicated, simplified, classified, transformed, quantized, and meshoptimizer-compressed. Names have been mapped into display labels (with Chinese names kept for search); source structure identifiers are retained in `data/manifest.json`.

## Human Reference Atlas / HuBMAP

Female reference organ geometry and registration references are credited to the Human Reference Atlas / HuBMAP, the Cyberinfrastructure for Network Science Center at Indiana University, Kristen Browne, Heidi Schlehlein, and the creators and contributors associated with each versioned reference object. Visible Human reference data originates from the NIH / National Library of Medicine Visible Human Project.

- Reference library, credits, citations, and CC BY 4.0 license: https://humanatlas.io/3d-reference-library
- Versioned objects used as inputs: [`data/sources.json`](data/sources.json).

The source list distinguishes the registration references from the female-specific organs incorporated into the final presentation. Original GLB meshes and local intermediate caches are not distributed in this repository. To cite a particular source dataset, follow its versioned reference-object link and retain that dataset's own creator and citation metadata.

Adaptations include coordinate conversion, registration to the base body, simplification, interpolation, mirroring and repositioning of breast components, local skin morphing, and re-anchoring sex-specific structures to a shared build. The displayed female body is a presentation adaptation rather than an unmodified HRA reference individual.

## Schematic geometry and screenshots

Some missing ligaments, muscle sheets, genital structures, and breast envelopes are project-generated schematic reconstructions. The manifest and structure inspector label these as `proc` / `Schematic model`.

The compiled mixed anatomical assets in `data/` and screenshots showing these assets are distributed by this project under CC BY 4.0. Project-specific adaptations: © 2026 Zihan Wang (Human Atlas 3D), further adapted for Your MedRig. Retain the original dataset credits above when redistributing these assets or images. This project does not imply endorsement by the dataset creators.

License: https://creativecommons.org/licenses/by/4.0/
Legal code: https://creativecommons.org/licenses/by/4.0/legalcode

## Fonts and software dependencies

Inter font files, distributed through `@fontsource-variable/inter`, use the SIL Open Font License 1.1. The font license is included at [`licenses/Inter-OFL.txt`](licenses/Inter-OFL.txt), which is copied into production builds.

Three.js, Vite, meshoptimizer, Fontsource tooling, and development dependencies retain their respective upstream software licenses, available in the installed packages and package metadata. No upstream anatomical organization is an author or endorser of this application.

## Redistribution

Preserve this attribution, the source links, and the anatomical data license when copying the model data, reproducing screenshots, or deploying an adapted site. Code and original project learning text are separately covered by the repository's MIT license.

## Software this project builds on

- **Human Atlas 3D** by Zihan Wang — MIT License. Viewer, data pipeline, encoded models and region close-ups. Structure and region descriptions translated from Chinese to English for Your MedRig.
- **Human Atlas** by ashemag — MIT License. The original Your MedRig single-file build and its study room (lessons and quizzes, `study.html`) were derived from it.

## Study room sources

The study room (`study.html`) includes a small BodyParts3D oral-cavity model (CC BY 4.0, credited above) and learning content informed by OpenStax *Anatomy and Physiology 2e* (CC BY 4.0) — https://openstax.org/details/books/anatomy-and-physiology-2e

## Deep Atlas models — Z-Anatomy (CC BY-SA 4.0)

The Deep Atlas (`deep.html`) and Spot It (`spot.html`) use the files in `deep/`: about 3,900 named structures with English and Latin names.

- “Z-Anatomy — The libre 3D atlas of anatomy”, CC BY-SA 4.0, based on “BodyParts3D, © The Database Center for Life Science” (CC BY 4.0). https://github.com/Z-Anatomy/Models-of-human-anatomy
- Cerebral cortex and white-matter surfaces: “Brain for Blender” by Anderson M. Winkler (brainder.org), CC BY-SA 3.0, as adapted in Z-Anatomy; Destrieux et al. (2010) parcellation computed with FreeSurfer.
- Cranial nerves may include material adapted from “Cranial Nerves and Foramina”, University of Dundee CAHID, CC BY 4.0.
- Kidney and ureter reference organs from the Human Reference Atlas (CC BY 4.0).
- The converted, chunked and compressed GLB release was prepared by the 3d-anatomy-atlas project (authorOd, “Svitylo 3D Anatomy Atlas”); full per-source credits and changes are in [`deep/ATTRIBUTION.md`](deep/ATTRIBUTION.md) and [`deep/LICENSES.md`](deep/LICENSES.md). Non-commercial assets listed there are **not** included.
- Your MedRig changes: the manifest was trimmed to the fields the app needs, structure names were cleaned for display, and colours are assigned per system at runtime.

## Muscle model — Z-Anatomy (CC BY-SA 4.0)

Muscles & Exercises (`muscles.html`) uses `muscles/muscles.glb`, an adaptation of Z-Anatomy / BodyParts3D muscle, tendon and bone geometry with 18 mapped muscle families, prepared by the anatomy-atlas project (SirwanAfifi). Credits and the full list of modifications are in [`muscles/NOTICE.txt`](muscles/NOTICE.txt); upstream terms in [`muscles/UPSTREAM-LICENSE.txt`](muscles/UPSTREAM-LICENSE.txt). Only the model and its region data are used; none of that project's code is included.

**ShareAlike:** the files in `deep/` and `muscles/`, and anything adapted from them, are distributed under CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0/. Keep these credits and the same licence when you redistribute them. The source authors do not endorse Your MedRig.

## Exercise library

- Exercise names, targets, equipment and step-by-step text: dataset by Hasan Emir Yıldırım, MIT License ([`exercises/LICENSE-text.txt`](exercises/LICENSE-text.txt)).
- Exercise photographs: Free Exercise DB by yuhonas and contributors, Unlicense / public domain — https://github.com/yuhonas/free-exercise-db ([`exercises/MEDIA-NOTICE.txt`](exercises/MEDIA-NOTICE.txt)). Photos are unchanged and shown only for exercises matched by name.
- No separately licensed Gym visual media is included.

## Learning modules

The readings, flashcards, quizzes and fill-in-the-blank sets in `learn/` (digestive, respiratory, lymphatic & immune) come from the human-atlas-enhanced project (PrejudiceNeutrino), MIT License. They were reformatted for Your MedRig; course-specific references were removed.

## Spot It

Spot It (`spot.html`) is an original Your MedRig feature (MIT) that uses the Deep Atlas models credited above.
