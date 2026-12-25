---
name: add-layer
description: Add an opt-in layer (motion, icons, virtualisation, shortcuts) to a component that exists. Use when a component needs a behaviour or look that not every app wants.
argument-hint: <component> <layer>
---
# Add a layer: $ARGUMENTS

A layer is one file, `src/<component>/<layer>.tsx`, published as `./<component>/<layer>`. It plugs into a slot or
into `render`; the core never knows it exists. Read "Three layers" in `ARCHITECTURE.md`.

1. A simple transition is CSS in the stylesheet, not a layer. If the core needs a new slot or prop for this, that
   changes its public interface: say so.
2. A library that is not there yet is a decision: ask. It becomes an optional peer (`peerDependencies`,
   `peerDependenciesMeta`) and a dev dependency.
3. Copy from `src/combobox/motion.tsx` or `icons.tsx`. Icons start with `"use no memo"`. Motion honours reduced
   motion. What a second component needs goes in `src/internal/`.
4. Show it in the gallery page and its API, and cover it: a unit test, `e2e/<component>/consumer.tsx` and the specs.
5. `pnpm build` writes the `exports`; add the file to `scripts/budgets/<component>.json`.
6. Add it to `docs/components.md` and `CHANGELOG.md`.
7. Run `scripts/check.sh --fast`, `node scripts/check-optional-peers.mjs`, `node scripts/check-published.mjs` and
   the component's specs, then `/review-change`.
