---
paths: ["src/**", "package.json", "tsdown.config.ts", "scripts/budgets/**"]
---
# Package for npm

- One folder of `src/` per component. `index.tsx` is its core; every other file there is a public, opt-in layer
  (`./<name>/<layer>`). Code that is not public goes in `src/internal/`.
- A core works with the required peers alone. A library only some users need is an optional peer, imported by a
  layer; the one exception is in `ARCHITECTURE.md`, rule 1 (`scripts/check-optional-peers.mjs`).
- Styles are plain CSS beside the component, inside `@layer components`, imported by whoever wants them and never
  by the component.
- The gallery (`src/gallery/`, served at `/__ui.html`) is not part of the package.
- A change to an export, a prop or a data attribute changes the public interface: write it in `CHANGELOG.md`.
- Every published file has a size budget in `scripts/budgets/`. Raising one is a decision, not a fix.
