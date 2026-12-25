// Builds a blank app against the packed tarball, as an app that installed it would: exports, the file list, the
// public types and the CSS after the app's own build have all to hold. Offline: peers are linked from this repo.
import { execFileSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import tailwind from "@tailwindcss/vite";
import { build } from "vite";

const repo = resolve(import.meta.dirname, "../..");
const run = (command, args) => execFileSync(command, args, { cwd: repo, stdio: "inherit" });
const app = mkdtempSync(join(tmpdir(), "hollow-consumer-"));

try {
  run("pnpm", ["run", "build"]);
  run("pnpm", ["pack", "--pack-destination", app]);
  const installed = join(app, "node_modules/@ordreth/hollow");
  mkdirSync(installed, { recursive: true });
  const tarball = readdirSync(app).find((file) => file.endsWith(".tgz"));
  run("tar", ["-xzf", join(app, tarball), "-C", installed, "--strip-components=1"]);

  const { dependencies, peerDependencies } = JSON.parse(readFileSync(join(installed, "package.json"), "utf8"));
  const needed = Object.keys({ ...dependencies, ...peerDependencies });
  for (const name of [...needed, "@types/react", "@types/react-dom", "tailwindcss", "vite"]) {
    mkdirSync(dirname(join(app, "node_modules", name)), { recursive: true });
    symlinkSync(join(repo, "node_modules", name), join(app, "node_modules", name));
  }
  for (const file of ["index.html", "main.tsx"]) cpSync(join(import.meta.dirname, file), join(app, file));
  const parts = readdirSync(join(repo, "e2e"), { withFileTypes: true }).filter((entry) =>
    existsSync(join(repo, "e2e", entry.name, "consumer.tsx")),
  );
  mkdirSync(join(app, "parts"));
  for (const { name } of parts) cpSync(join(repo, "e2e", name, "consumer.tsx"), join(app, "parts", `${name}.tsx`));
  // the documented way: Tailwind first, then the stylesheets
  const sheets = readdirSync(join(installed, "dist"), { recursive: true }).filter(
    (file) => file.endsWith(".css") && !file.startsWith("styles"),
  );
  const imports = ["tailwindcss", ...sheets.sort().map((file) => `@ordreth/hollow/${file}`)];
  const rules = readFileSync(join(import.meta.dirname, "app.css"), "utf8");
  writeFileSync(join(app, "app.css"), `${imports.map((name) => `@import "${name}";`).join("\n")}\n${rules}`);
  writeFileSync(join(app, "package.json"), JSON.stringify({ private: true, type: "module" }));
  writeFileSync(
    join(app, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        ...JSON.parse(readFileSync(join(repo, "tsconfig.base.json"), "utf8")).compilerOptions,
        skipLibCheck: false,
      },
      include: ["main.tsx", "parts"],
    }),
  );
  run(join(repo, "node_modules/.bin/tsc"), ["-p", join(app, "tsconfig.json")]);

  await build({
    configFile: false,
    root: app,
    logLevel: "error", // quiet about the "use client" of dependencies
    plugins: [tailwind()],
    build: { outDir: join(repo, "node_modules/.cache/consumer"), emptyOutDir: true },
  });
} finally {
  rmSync(app, { recursive: true, force: true });
}
