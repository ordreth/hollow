import babel from "@rolldown/plugin-babel";
import { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "tsdown";

export default defineConfig({
  // src/<name>/index is a component's core, src/<name>/<layer> an opt-in layer of it
  entry: ["src/*/*.{ts,tsx}", "!src/**/*.test.{ts,tsx}", "!src/{gallery,internal}/**"],
  root: "src",
  // one output file per source file, so a bundler can drop what is not imported
  unbundle: true,
  platform: "neutral",
  dts: true,
  plugins: [babel({ presets: [reactCompilerPreset()] })],
  copy: [{ from: "src/!(gallery|internal)/**/*.css", to: "dist", flatten: false }],
  exports: {
    customExports: ({ ".": lone, ...exports }) => ({
      ...exports,
      // a package with a single component would export it as "."; it keeps the name of its folder
      ...(lone && { [`./${lone.split("/")[2]}`]: lone }),
      "./*.css": "./dist/*.css",
    }),
  },
  publint: { level: "error" },
  attw: { profile: "esm-only", level: "error" },
});
