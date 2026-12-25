---
name: new-component
description: Add a component to Hollow UI, with its core, styles, layers, gallery page, tests and size budgets. Use when asked for a new component.
argument-hint: <slug>
---
# New component: $ARGUMENTS

1. A new component is a decision. Check it against "Scope" in `ARCHITECTURE.md`; if the owner did not ask for this
   one by name, ask first.
2. Read `ARCHITECTURE.md`, "Adding a component" in `CONTRIBUTING.md`, and the Base UI part's `.d.ts`. Copy the
   shape of `src/select/`, and the files of the component closest to the new one.
3. Add it to `src/gallery/components.ts`, with a silhouette in `src/gallery/scene/shapes.ts`.
4. Write the core, the stylesheet, the layers it has a use for, and the unit and server-render tests.
5. Write the gallery page. Try the behaviour in a browser before saying what a key does, then write the specs.
6. `pnpm build` writes the `exports` of `package.json`. Then `node scripts/check-published.mjs` names each file that
   needs a budget: add `scripts/budgets/<slug>.json`, a little above what each takes.
7. Add its smallest use to `docs/components.md`, a row to the table in `README.md` and a line to `CHANGELOG.md`.
8. Run `scripts/check.sh --fast`, then `pnpm exec playwright test e2e/<slug>/` for `chromium`, `firefox`, `webkit`
   and `mobile`. Run the `visual` project and look at every new screenshot before keeping it.
9. Run `/review-change`. Say what was not run or not tried.
