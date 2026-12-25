---
name: release
description: Prepare a release of the package. Prepares only, never publishes, tags or pushes.
argument-hint: "[version]"
disable-model-invocation: true
---
# Prepare a release: $ARGUMENTS

The owner releases. Never run `npm publish` or `pnpm publish`, never tag or push, and leave `private: true`.

1. Start from a clean `main`.
2. Run `scripts/check.sh` whole. It takes hours: say so before starting. CI does not compare screenshots, so this is
   where they are compared. Stop on any failure.
3. Without a version given, choose it from "Unreleased" in `CHANGELOG.md` (semver; before 1.0 a breaking change
   raises the minor).
4. Set it in `package.json`. In `CHANGELOG.md`, head those lines `## <version> - <date>` and leave an empty
   "Unreleased" above.
5. `pnpm build`, then `pnpm pack --dry-run`: only `dist/`, `package.json`, `README.md` and `LICENSE` go out.
6. Commit as `chore: release <version>`, and give the owner the commands to tag it `v<version>` and push.
