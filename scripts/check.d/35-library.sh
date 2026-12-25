# shellcheck shell=sh
# Reads dist/, which web-build has just written.
if full; then
  run lib-optional-peers node scripts/check-optional-peers.mjs
  run lib-published node scripts/check-published.mjs
  # asks the registry: needs the network
  run lib-audit pnpm audit --prod --audit-level=high
fi
