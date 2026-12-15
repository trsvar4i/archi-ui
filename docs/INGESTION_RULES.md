# Component ingestion rules

## Modes

- `vendored-or-cli`: code may be stored in this repository when the upstream license permits redistribution; retain notices.
- `package-or-cli`: prefer dependency/CLI integration and thin wrappers.
- `reference-only`: store catalog metadata and installation instructions only. Do not mirror source code into this repository.

## Quality gate

Every component added to the curated library must have:

1. source + upstream URL;
2. license classification;
3. category and tags;
4. responsive behavior checked;
5. reduced-motion fallback or documented exception;
6. keyboard/accessibility check where interactive;
7. no unnecessary dependency duplication;
8. demo entry planned for the prototype board.
