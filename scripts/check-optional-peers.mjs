// A component's core (export "./<name>") has to work without the optional peers; only its layers may import them.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const optional = Object.keys(pkg.peerDependenciesMeta ?? {}).filter((name) => pkg.peerDependenciesMeta[name].optional);
// ARCHITECTURE.md rule 1: these cores are built on their engine, so an app that uses them installs it
const built = { "@daypicker/react": ["./calendar", "./date-picker"] };
const imports = /(?:\bfrom\s*|\bimport\s*\(?\s*)["']([^"']+)["']/g;
let failed = false;
let checked = 0;

for (const [entry, target] of Object.entries(pkg.exports ?? {})) {
  const file = typeof target === "string" ? target : target.default;
  if (!/^\.\/[^/]+$/.test(entry) || !file?.endsWith(".js")) continue;
  checked += 1;
  const seen = new Set();
  const queue = [join(file)];
  while (queue.length) {
    const current = queue.pop();
    if (seen.has(current)) continue;
    seen.add(current);
    for (const [, specifier] of readFileSync(current, "utf8").matchAll(imports)) {
      if (specifier.startsWith(".")) queue.push(join(dirname(current), specifier));
      else if (
        optional.some(
          (name) => (specifier === name || specifier.startsWith(`${name}/`)) && !built[name]?.includes(entry),
        )
      ) {
        process.stderr.write(`${entry} reaches the optional peer ${specifier} through ${current}\n`);
        failed = true;
      }
    }
  }
}
if (!checked) process.stderr.write("no component in package.json exports: build first\n");
process.exit(failed || !checked ? 1 : 0);
