---
name: review-change
description: Check and review the current change before it is committed. Use when a change to src/ or e2e/ is finished.
---
# Review the change

1. Run `scripts/check.sh --fast`.
2. Run the specs of what changed: `pnpm exec playwright test e2e/<component>/ --project=chromium`. A change to
   `src/internal/`, `src/styles/` or the shared gallery code touches every component that uses it.
3. Give the diff to the `reviewer` agent.
4. Fix what it finds that holds, and run the checks again. Every bug fixed gets a test.
5. Say what was run, what failed and what was not tried.
