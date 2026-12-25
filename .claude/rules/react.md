---
paths: ["src/**", "e2e/**"]
---
# Gallery, styles and tests

- Colors, radius, shadow and duration come from the tokens (`src/styles/tokens.css`); no literal color in a
  component.
- A new prop, state or layer is shown in the component's gallery page and tested in its specs.
- The gallery loads every page's styles together, so a selector in `page.css` or in a `demo.css` reaches the other
  pages: scope it to the component.
- `e2e/known-violations.json` is a debt list: it only shrinks.
- Look at a changed screenshot before replacing the baseline, and say why it changed.
