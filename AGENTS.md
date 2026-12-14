# ARCHI UI — rules for coding agents

1. **Search first.** Run `npm run search -- <purpose or id>` (or read `registry/components.json`) before creating a component.
2. **Reuse, don't duplicate.** If a registry entry covers the need, use it. Do not add near-identical variants as new components.
3. **Keep it responsive and accessible.** Check 375, 768 and 1440 px. Keep semantic HTML, keyboard operation, visible focus, labels and ARIA states. Give hover-only effects a touch fallback.
4. **Respect reduced motion.** Non-essential motion must stop under `prefers-reduced-motion`. Use `useReducedMotion` for Motion and the global rule in `src/styles/tokens.css` for CSS.
5. **Prefer lightweight implementations.** Use CSS for simple states, Motion for ordinary interaction, and add GSAP, Three.js or other heavy libraries only when the effect cannot be done without them.
6. **Check the source and licence.** Record the upstream URL and licence in the registry. Never copy code from a source whose licence does not clearly allow redistribution. Reference-only sources are described in the registry, not vendored. If a licence is unclear, write an independent implementation of the idea instead.
7. **Expose props, avoid brand colours.** Useful settings are props. Colours come from `--ai-*` tokens, not hard-coded brand values.
8. **Stop what is off screen.** Infinite animations pause when the element is not visible (`useInView`). Remove listeners, timers and animation frames on unmount.
9. **Update the registry and docs with every addition.** Add the entry, its demo (`src/playground/demos/<category>.tsx`), run `npm run registry`, and update `THIRD_PARTY_NOTICES.md` if a new source is involved.
10. **Verify before "ready".** Open the component on the board, check the console is free of errors, try its interactions, and only then set `"status": "ready"`. Never mark a placeholder, an unverified effect or an unfinished operation as ready.

## Commands

- `npm run dev` — board
- `npm run typecheck` — TypeScript
- `npm run validate` — registry integrity (fields, files, demos, category sizes)
- `npm run test` — Vitest
- `npm run build` — typecheck, validate, production build
- `npm run registry` — regenerate the README table
- `npm run search -- <query>` — search the registry

## Do not

- Commit `node_modules/` or `dist/`.
- Add a dependency for one simple effect.
- Edit `registry/components.json` by hand without running `npm run validate`.
