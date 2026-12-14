# Third-party notices

## Status of this repository

Every component in `src/components/` was written for ARCHI UI. No third-party source code is included in this repository.
Each registry entry records `implementation` and `license`; the `inspiration` field names the projects whose general ideas were used. An idea, a visual pattern or a commonly used interaction is not a copy of someone else's code.

The dependencies listed in `package.json` (React, React DOM, Motion, Vite, TypeScript, Vitest, tsx) are installed from npm and keep their own licences.

## Sources reviewed for ideas

Licence information below was recorded in earlier project notes. It has **not** been re-checked against each upstream project in this revision. Re-check the upstream licence before copying, adapting or installing anything from these sources.

| Source | URL | Recorded licence (to re-verify) | Use in this repository |
| --- | --- | --- | --- |
| aliakseych/components | https://github.com/aliakseych/components | not recorded | Ideas only (magnetic button, rotating placeholder, lattice / gooey / wave loaders) |
| Magic UI | https://magicui.design/ | MIT (to re-verify) | Ideas only |
| Motion Primitives | https://motion-primitives.com/ | MIT (to re-verify) | Ideas only |
| Animate UI | https://animate-ui.com/ | MIT (to re-verify) | Ideas only |
| React Bits | https://www.reactbits.dev/ | MIT + Commons Clause (to re-verify); redistribution of source as a component bundle is restricted | Reference only. Not vendored. |
| Aceternity UI | https://ui.aceternity.com/ | Custom licence (to re-verify); redistribution restricted | Reference only. Not vendored. |

## Rules that apply when a third-party source is used

- A component copied or adapted from an upstream project is marked `implementation: "adapted"` and keeps the upstream copyright notice and licence text in this file.
- A component that is only installed from a package or CLI is marked `implementation: "external"` and carries an `installCommand`; its code is not copied here.
- Reference-only sources are documented here and in the registry, but their code is not stored in this repository. Install them into the final project when needed.
