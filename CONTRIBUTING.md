# Adding a component

We do not accept contributions at this time. This is the recipe for our own work, and for a fork.

The rules are in [ARCHITECTURE.md](ARCHITECTURE.md). This is the recipe, so that a component does not have to be
worked out again from the ones before it. `<slug>` is the folder name, as in `src/gallery/components.ts`.

## Its files

Before work starts the component is added to `src/gallery/components.ts`, with a silhouette in
`src/gallery/scene/shapes.ts`. After that it is these, and nothing else has to change:

| Folder or file | What goes there | Copy from |
|---|---|---|
| `src/<slug>/` | `index.tsx`, `<slug>.css`, `icons.tsx`, `motion.tsx`, `<slug>.test.tsx`, `ssr.test.tsx` | `src/combobox/` |
| `src/gallery/<slug>/` | `doc.tsx` (exports `doc`), `Anatomy.tsx`, `Playground.tsx`, `examples/*.tsx` | `src/gallery/combobox/` |
| `e2e/<slug>/` | `ui.spec.ts`, `consumer.tsx`, `consumer.spec.ts`, `visual.spec.ts` | `e2e/combobox/` |
| `scripts/budgets/<slug>.json` | gzipped bytes allowed per published file, a little above what it takes | `combobox.json` |

A layer with nothing to offer is left out: no `motion.tsx` for a component without a popup, no `icons.tsx` without a
slot. The gallery, the consumer app and the checks find the folders by themselves.

## Core

- Look up the Base UI part first; read its `.d.ts` in `node_modules/@base-ui/react/<slug>/`.
- `"use no memo"` on the core and the icons, no `"use client"`. Every part has `data-part="<slug>-<part>"`.
- Shared by more than one component: `src/internal/` (the spring of a popup, the chevron, check and close icons).
- Accessibility warnings Base UI prints in development are findings.

## Gallery

- `doc.tsx` imports its own stylesheet, `../../<slug>/<slug>.css`. `gallery.css`, `page.css` and `ui/` are shared:
  styles for one component only go in a `.css` file in its folder.
- A popup that can be placed uses `ui/Stage.tsx` for its playground; anything else brings its own, with
  `ui/Controls.tsx`, and sets `playgroundText`.
- `Anatomy` takes the component apart on `ui/Exploder.tsx`, drawn from the state of a live one.
- The pages are meant to be bold and alive, never a plain docs template; motion honours reduced motion.
- Every example is its own file, imports from `../../../<slug>`, and is shown as it runs (`published.ts`).
- Every control has an accessible name, different from the others on the page.

## Tests

- `ui.spec.ts`: `pageChecks(path)`, axe on everything it opens in both schemes, a test for every row of `keys`,
  pointer and touch (`hasTouch`), and each state the examples show.
- `consumer.tsx` default-exports the component in a blank app. All parts share one page, so names must not contain
  those of another component's: start them with the component's own name.
- `consumer.spec.ts`: looks, the app's tokens, a narrow screen, reduced motion, the strict CSP, and `@speed`.
- `visual.spec.ts`: `componentViews("<slug>", popup?)`. Every new screenshot is looked at before it
  is kept.
- Read the real behaviour in a browser before writing what a key does.

## Which tests to run

The quick ones while you work, the whole check before you call it done:

```sh
scripts/check.sh --fast
HOLLOW_PORT=4200 pnpm exec playwright test <slug>/ --project=chromium --workers=1
scripts/check.sh
```

`HOLLOW_PORT` moves both servers (4200 and 4201), so that two copies of the project can test at once.

## Shared files

Besides its own folders, a new component touches only these:

- `package.json`: the build writes the `exports`; commit what it wrote;
- `docs/components.md`, for its smallest use; the table in `README.md`; a line in `CHANGELOG.md`;
- the screenshots that show the whole collection.
