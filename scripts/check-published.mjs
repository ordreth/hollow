// What ARCHITECTURE.md promises of the published files, and that a test cannot see: their size, and that nothing
// in them injects markup, evaluates text, talks to the network or stores data. Reads dist/.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

// gzipped bytes, one file of scripts/budgets per folder of src/; raising one is a decision, not a fix
const budgets = Object.fromEntries(
  readdirSync("scripts/budgets").flatMap((name) => {
    const files = JSON.parse(readFileSync(join("scripts/budgets", name), "utf8"));
    return Object.entries(files).map(([file, bytes]) => [`${name.replace(".json", "")}/${file}`, bytes]);
  }),
);
const forbidden =
  /dangerouslySetInnerHTML|innerHTML|\beval\(|new Function|\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage|indexedDB|document\.cookie|url\(|@import\s+["']https?:/;
const literalColor = /#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|oklch)a?\(/i;

const failures = [];
const files = readdirSync("dist", { recursive: true }).filter((file) => /\.(js|css)$/.test(file));
for (const file of files) {
  const source = readFileSync(join("dist", file), "utf8");
  const size = gzipSync(source, { level: 9 }).length;
  if (!(file in budgets)) failures.push(`${file} has no size budget`);
  else if (size > budgets[file]) failures.push(`${file} is ${size} B gzipped, over its ${budgets[file]} B budget`);
  const found = source.match(forbidden);
  if (found) failures.push(`${file} contains ${found[0]}`);
  // core and icons are imported by server components, where the compiler's memo hook throws
  if (/\/(index|icons)\.js$/.test(file) && source.includes("react/compiler-runtime"))
    failures.push(`${file} uses a hook: start its source with "use no memo"`);
  // colours come from the tokens
  if (file.endsWith(".css") && file !== "styles/tokens.css" && literalColor.test(source))
    failures.push(`${file} has a literal colour`);
}
if (!files.length) failures.push("dist/ is empty: build first");

process.stderr.write(failures.map((line) => `${line}\n`).join(""));
process.exit(failures.length ? 1 : 0);
