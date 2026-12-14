# ARCHI UI — Interactive Component Library

Animated, interactive components for landing pages, HTML presentations and educational or commercial web projects.
The repository is both a component base (each component is a standalone file) and a board for comparing them live.

## Quick start

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev        # board at http://localhost:5173
npm run build      # typecheck + registry validation + production build
npm run test       # registry and search tests
npm run search -- tilt        # find components by name, id, tag or purpose
npm run registry   # regenerate the component table below
```

## What the board does

- Live preview of every component. Buttons press, fields take input, FAQ items open, menus switch and the scroll and pointer effects respond to you.
- Search, category sidebar, engine and source filters, counters, Light / Dark theme.
- **Replay** restarts one demo; **Replay all** restarts every demo.
- **Code** opens a dialog with Preview (with settings), Code (source with Copy code) and Props.
- **Source** links to the component file on GitHub.
- Demos load lazily: a category's code is fetched when its cards approach the viewport, and each demo has its own error boundary.

## Using components in a project

Components are plain React + TypeScript (client components). Copy the component file, and the stylesheet for its category, into your project:

- `src/components/<category>/<name>.tsx`
- `src/components/<category>/<category>.css`

Install the runtime dependency where a component needs it:

```bash
npm install motion
```

Components that use CSS only (`engine: css`, `svg`, `canvas`) need no dependency. Every component:

- exposes its useful settings as props (see the Props tab or `registry/components.json`);
- respects `prefers-reduced-motion` (JavaScript motion is switched off, CSS animations are removed by a global rule in `src/styles/tokens.css`);
- stops infinite animations when it leaves the viewport;
- reads colours from the `--ai-*` design tokens in `src/styles/tokens.css`, so it can be themed without editing the component.

Background layers (`backgrounds`) are absolutely positioned. Put them in a `position: relative; overflow: hidden` container and place the content above them with `position: relative; z-index: 1`.

## Repository layout

```text
src/
  components/          one file per component, grouped by category, plus one stylesheet per category
  playground/          the board: Playground, ComponentCard, ComponentDialog, LazyDemo, filters
    demos/             demo wrappers per category (the settings each component exposes on the board)
  registry/            types, search and the loader for registry/components.json
  styles/tokens.css    design tokens and the reduced-motion rule
  utils/               cn, cssVars, useInView, settings helpers
registry/components.json   single source of truth for component metadata
scripts/               validate-components.ts, build-registry.ts, search-components.ts
tests/                 registry and search tests (Vitest)
```

## Adding a component

1. Search first: `npm run search -- <purpose>`. Reuse an existing component rather than writing a near-duplicate.
2. Write the component in `src/components/<category>/<name>.tsx`. Use Motion only when the effect needs it; prefer CSS for simple states.
3. Add its styles to the category stylesheet, using `ai-` class names and `--ai-*` tokens.
4. Add a demo in `src/playground/demos/<category>.tsx`, keyed by the component id.
5. Add an entry to `registry/components.json`: source, license, engine, dependencies, complexity, touch fallback, props and controls.
6. Run `npm run registry` (updates the table below) and `npm run build`.
7. Check the component on the board at 375, 768 and 1440 px, with the console open, before setting `"status": "ready"`.

Controls available to demos are defined in `src/playground/controls.ts`: `speed`, `delay`, `direction`, `blur`, `stagger`, `strength`, `scale`, `radius`, `duration`, `density`, `intensity`, `pointer`.

## Licensing

All components in this repository are written for ARCHI UI. Ideas were taken from the sources listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md); no third-party source code is included. Before adding anything that is copied or adapted from another project, follow the rules in [AGENTS.md](AGENTS.md).

## Component registry

<!-- registry:start -->

| Category | Component | Id | Engine | Complexity | Status |
| --- | --- | --- | --- | --- | --- |
| Buttons | Magnetic Button | `magnetic-button` | motion | light | ready |
| Buttons | Shine Button | `shine-button` | css | light | ready |
| Buttons | Ripple Button | `ripple-button` | css | light | ready |
| Buttons | Slide Icon Button | `slide-icon-button` | css | light | ready |
| Buttons | Pulse CTA Button | `pulse-cta-button` | css | light | ready |
| Inputs | Floating Label Input | `floating-label-input` | css | light | ready |
| Inputs | Glow Focus Input | `glow-focus-input` | css | light | ready |
| Inputs | Underline Draw Input | `underline-draw-input` | css | light | ready |
| Inputs | Morph Search Input | `morph-search-input` | motion | medium | ready |
| Inputs | Rotating Placeholder Input | `rotating-placeholder-input` | motion | light | ready |
| FAQ / Accordion | Simple Accordion | `simple-accordion` | motion | light | ready |
| FAQ / Accordion | Rotating Plus Accordion | `rotating-plus-accordion` | css | light | ready |
| FAQ / Accordion | Split Index Accordion | `split-index-accordion` | css | light | ready |
| FAQ / Accordion | Glow Accordion | `glow-accordion` | css | light | ready |
| FAQ / Accordion | Stagger Accordion | `stagger-accordion` | motion | medium | ready |
| Text animations | Fade Up Text | `fade-up-text` | motion | light | ready |
| Text animations | Blur Reveal Text | `blur-reveal-text` | motion | medium | ready |
| Text animations | Split Letters Text | `split-letters-text` | motion | medium | ready |
| Text animations | Gradient Sweep Text | `gradient-sweep-text` | css | light | ready |
| Text animations | Typewriter Text | `typewriter-text` | css | medium | ready |
| Cards | 3D Tilt Card | `tilt-card` | motion | medium | ready |
| Cards | Pointer Spotlight Card | `pointer-spotlight-card` | css | medium | ready |
| Cards | Lift Card | `lift-card` | css | light | ready |
| Cards | Border Beam Card | `border-beam-card` | css | medium | ready |
| Cards | Flip Card | `flip-card` | css | light | ready |
| Loaders / Progress | Lattice Loader | `lattice-loader` | css | light | ready |
| Loaders / Progress | Gooey Loader | `gooey-loader` | svg | medium | ready |
| Loaders / Progress | Wave Spinner | `wave-spinner` | css | light | ready |
| Loaders / Progress | Orbit Loader | `orbit-loader` | css | light | ready |
| Loaders / Progress | Text Dots Loader | `text-dots-loader` | css | light | ready |
| Navigation | Pill Nav | `pill-nav` | motion | medium | ready |
| Navigation | Underline Nav | `underline-nav` | motion | light | ready |
| Navigation | Hover Nav | `hover-nav` | motion | medium | ready |
| Navigation | Floating Dock | `floating-dock` | motion | medium | ready |
| Navigation | Reveal Menu | `reveal-menu` | motion | medium | ready |
| Backgrounds | Spotlight | `spotlight` | motion | medium | ready |
| Backgrounds | Grid Glow | `grid-glow` | css | medium | ready |
| Backgrounds | Aurora Background | `aurora-background` | css | light | ready |
| Backgrounds | Noise Gradient | `noise-gradient` | css | light | ready |
| Backgrounds | Interactive Dots | `interactive-dots` | canvas | medium | ready |

<!-- registry:end -->
