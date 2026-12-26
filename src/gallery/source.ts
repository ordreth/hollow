// The copy-and-paste way in: the files of a component as they are in the repository, with every file they import.
// Their imports are relative, so they work wherever the folder is put.
import license from "../../LICENSE?raw";
import manifest from "../../package.json";

const found = import.meta.glob<string>(["../*/*.{ts,tsx,css}", "!../gallery/**", "!../**/*.test.*"], {
  eager: true,
  query: "?raw",
  import: "default",
});
const files: Record<string, string> = Object.fromEntries(
  Object.entries(found).map(([path, source]) => [path.slice("../".length), source]),
);

// at the start of a line, so that an import written in a comment is not followed
const specifiers = /^(?:import\s+(?:[^;"']*?\sfrom\s+)?|export\s[^;"'=(]*?\sfrom\s+|@import\s+)["']([^"']+)["']/gm;

const ranges: Record<string, string> = { ...manifest.peerDependencies, ...manifest.dependencies };

export type Layer = { name: string; entry: string };

const order = ["Core", "Styles", "Icons", "Motion"];

/** What can be taken of a component: each file of its folder. */
export const layersOf = (slug: string): Layer[] =>
  Object.keys(files)
    .filter((path) => path.startsWith(`${slug}/`))
    .map((entry) => {
      const file = entry.slice(slug.length + 1);
      const base = file.slice(0, file.lastIndexOf("."));
      const name = file.endsWith(".css")
        ? "Styles"
        : base === "index"
          ? "Core"
          : base[0]?.toUpperCase() + base.slice(1);
      return { name, entry };
    })
    .sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name));

function resolve(from: string, specifier: string): string {
  const path = new URL(specifier, `file:///${from}`).pathname.slice(1);
  const hit = [path, `${path}.tsx`, `${path}.ts`, `${path}/index.tsx`].find((candidate) => candidate in files);
  if (!hit) throw new Error(`${from} imports ${specifier}, which is not in the source`);
  return hit;
}

/** The files to copy for these layers, the license last, and the packages they import besides React. */
export function filesFor(layers: Layer[]): { paths: string[]; packages: string[] } {
  const paths = layers.map(({ entry }) => entry);
  const packages = new Set<string>();
  // the list grows while it is walked
  for (const path of paths) {
    for (const [, specifier = ""] of (files[path] ?? "").matchAll(specifiers)) {
      if (specifier.startsWith(".")) {
        const next = resolve(path, specifier);
        if (!paths.includes(next)) paths.push(next);
      } else {
        const name = specifier
          .split("/")
          .slice(0, specifier.startsWith("@") ? 2 : 1)
          .join("/");
        if (name !== "react" && name !== "react-dom") packages.add(name);
      }
    }
  }
  return { paths: [...paths, "LICENSE"], packages: [...packages].sort() };
}

export const sourceOf = (path: string): string => (path === "LICENSE" ? license : (files[path] ?? ""));

export const installCommand = (packages: string[]): string =>
  `npm install ${packages.map((name) => `"${name}@${ranges[name] ?? "latest"}"`).join(" ")}`;
