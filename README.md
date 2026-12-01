# Your MedRig

**An interactive 3D atlas of the human body — explore it in your browser, from the whole body down to a single tendon.**

Male and female models · 15 organ systems · a 3,900-structure Deep Atlas · muscles with 1,300+ exercises · learning modules · the Spot It anatomy game

![Your MedRig overview: full-body anatomy with system toggles, search and explode slider](docs/screenshots/overview.png)

## Features

| | Feature | What you can do |
| :--: | :-- | :-- |
| 🧍 | **Male / female models** | Switch with a smooth morph; sex-specific anatomy appears on a shared base body. Shortcut: `M`. |
| 🦴 | **Organ systems** | Toggle bones, muscles, ligaments, heart, arteries, veins, nerves, sense organs, respiratory, digestive, urinary, reproductive, endocrine, lymphatic and skin, or use the Skeleton / Organs presets. |
| 🎯 | **Regional close-ups** | Shoulder, knee, ankle, foot, core, spine, brain, heart and lungs, reproductive anatomy and more — the camera flies in and shows key points, common injuries, training and prevention tips. |
| 🔎 | **Search** | Press `/` and type a name such as "Achilles", "ACL" or "gluteus maximus"; press Enter to open the top result. |
| 📖 | **Structure descriptions** | Click any structure for its location, attachments, actions and a sport and health note. |
| 🧩 | **Exploded view** | Drag the slider from the assembled body, to separated systems, to an inventory of every piece. |
| 🎓 | **Study room** | Learning tracks with lessons and quizzes, plus a small 3D explorer. |
| 🔬 | **Deep Atlas** (`deep.html`) | About 3,900 structures from Z-Anatomy with English and Latin names — every bone, muscle part, vessel, nerve, brain gyrus and lung segment. Search, focus, hide, isolate and see-through modes; shareable links to any structure. |
| 💪 | **Muscles & Exercises** (`muscles.html`) | Pick a muscle group on a detailed 3D muscle model and browse 1,300+ exercises with steps and photos; the main and supporting muscles light up on the body. |
| 📚 | **Learn** (`learn.html`) | Digestive, respiratory and lymphatic & immune modules: readings, flashcards, quizzes, fill-in-the-blank and a glossary that jumps to the 3D body. Progress is saved on your device. |
| 🎯 | **Spot It** (`spot.html`) — *only in Your MedRig* | A 3D anatomy game. *Find it*: click the named part on the body. *Name it*: identify the highlighted part. Five decks (bones, muscles, organs, heart & vessels, brain & nerves), personal bests, a "practise my misses" round, and a challenge link that gives a friend the same ten questions. |

![Female model](docs/screenshots/female.png)
![Structure inspector](docs/screenshots/inspect.png)
![Knee close-up](docs/screenshots/region-knee.png)

## Shared Study Room

`MedRig-Study-Room.html` is the self-contained study room with the physiology curriculum, interactive lessons and male/female organ views. It is served from `public/` at `/MedRig-Study-Room.html`; downloadable models are at `/MedRig-Male.glb` and `/MedRig-Female.glb`. Rebuild it with the scripts in `atlas/` (`prepare.cjs`, then `bundle.cjs`), which read the classic pages in `public/classic/` and write into `public/`.

## Classic single-file version

The earlier single-file MedRig atlas (male and female) is kept in [public/classic/](public/classic/index.html). Once deployed it is at `/classic/` on the site, and each file also works offline when opened directly.

## Run locally

Requires Node.js 22.12 or newer. No accounts, API keys or backend are needed.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5178. To build the static site run `npm run build`; the output is in `dist/`. `npm run check:assets` validates the encoded models and documentation links.

## Publish on GitHub Pages

This repository includes a workflow at `.github/workflows/pages.yml`. In the repository go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**. Every push to `main` then builds and publishes the site. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for other hosts.

## Controls

| Action | How |
| :-- | :-- |
| Rotate | Drag |
| Zoom | Scroll / pinch |
| Pan | Right-drag or Shift + drag |
| Inspect / focus | Click / double-click a structure |
| Views | `F` front · `S` side · `B` back · `R` reset · `Esc` back |

## Data and licensing

Application code and original text are licensed under the [MIT License](LICENSE). Data and media keep their own licences — keep the credits in [public/ATTRIBUTION.md](public/ATTRIBUTION.md) when you redistribute them or deploy a copy.

- **BodyParts3D**, © The Database Center for Life Science (DBCLS) — base anatomical geometry, CC BY 4.0.
- **Human Reference Atlas / HuBMAP** — female reference organs and registration references, CC BY 4.0.
- **Z-Anatomy** (Gauthier Kervyn, Marcin Zielinski; based on BodyParts3D) — Deep Atlas and muscle models, **CC BY-SA 4.0**; brain surfaces from Brain for Blender (Anderson M. Winkler), CC BY-SA 3.0. Files in `public/deep/` and `public/muscles/`, and anything adapted from them, must be shared under the same licence.
- **Exercise data** by Hasan Emir Yıldırım (MIT) and **Free Exercise DB** photographs (Unlicense).
- **Learning modules** from human-atlas-enhanced by PrejudiceNeutrino (MIT).
- **Inter** typeface — SIL Open Font License 1.1.

Your MedRig is built on two open-source projects, both MIT licensed: **Human Atlas 3D** by Zihan Wang (viewer, data pipeline, models and close-ups) and **Human Atlas** by ashemag (the original single-file build and study room). Their copyright notices are kept in [LICENSE](LICENSE). The structure and region descriptions were translated from Chinese into English for this edition.

Some structures are schematic reconstructions built from the anatomical literature; they are labelled **Schematic model** in the app.

> Your MedRig is for education and visualisation. It is not intended for diagnosis, treatment or clinical decision-making.

## Maintainer

Youngyang (Ramesh Bahadur Subba) · Bhutan Biotech Centre for Research and Innovation · Thimphu, Bhutan
