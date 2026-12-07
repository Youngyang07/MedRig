# MedRig — Version 1.0

MedRig is a simulation-first medical and life sciences learning platform for students. **Explore → Understand → Simulate → Apply → Master.**

## Learning workspace

- Seven academic areas: MBBS, Nursing, Anatomy & Physiology, Biochemistry, Genetics, Biotechnology and Microbiology.
- Interactive anatomy atlas and 37 core simulation listings across Genetics, Biochemistry, Microbiology and Physiology.
- Searchable Simulation Studio at `/simulations` and connected learning journeys at `/journeys`.
- Subject library, assessments, spaced repetition and browser-local progress.
- No AI tutor, account synchronization or external AI service in this release.

[Release notes](CHANGELOG.md) · [Production site](https://med-rig.vercel.app)

## Development

```bash
npm ci
npm run dev
npm run typecheck
npm run lint
npm run build
```

Next.js, React, TypeScript, Tailwind CSS and Three.js / React Three Fiber. See [asset guidelines](docs/ASSETS.md) and [upstream sources](docs/UPSTREAM.md).

Anatomy assets derived from BodyParts3D, Database Center for Life Science, CC BY 4.0. Other conceptual models are simplified educational schematics. See the in-app attribution and asset guidelines.

**For study only.** Not a clinical reference or a diagnostic or treatment tool. Content requires expert review. Progress is saved on the current browser; it does not follow students across devices.

## Copyright

© 2026 MedRig. All rights reserved for original MedRig materials. This notice does not extend to third-party assets, scientific data, open-source dependencies or other material governed by separate rights or licenses. Existing attribution and license terms remain unchanged. See [COPYRIGHT.md](COPYRIGHT.md).
