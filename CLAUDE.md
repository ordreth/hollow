# hollow

Accessible React components with an empty core and opt-in layers: `@ordreth/hollow`.

## Setup

`nix develop` has Node, pnpm, Python and the browsers Playwright runs. Without Nix, install Node 24, pnpm and
Python 3, then `pnpm install --frozen-lockfile` and `pnpm exec playwright install`.

`pnpm dev` opens the gallery (`/__ui.html`), one page per component.

## This project

- Read `ARCHITECTURE.md` before touching `src/`: its rules are not negotiable. `src/select/` is the model.
- `CONTRIBUTING.md` is the recipe for a component: its files and its tests. Rules by path are in `.claude/rules/`.
- Decided: Base UI for behaviour, plain CSS for styles (Tailwind only in the gallery), MIT, React 19+.
- Ask before widening the scope or adding a dependency.
- Not published: `private: true` stays until the owner releases. Never publish to npm.

## Testing

```sh
scripts/check.sh --fast    # before every commit
scripts/check.sh           # everything; hours, so only when the owner asks
```

- With a change, run the Playwright specs of what it touches:
  `pnpm exec playwright test e2e/<component>/ --project=chromium`.
- A new or changed screenshot is looked at before it is kept.

## Working here

- Fix the finding, not the check.
- The smallest change that solves the whole task. Test what should keep working.
- Commit finished, checked work to the local repository without asking; never push. Commit messages carry no
  attribution or tool mention.
- Nothing committed holds a real name, a personal address or a local path; the author is Ordreth.
