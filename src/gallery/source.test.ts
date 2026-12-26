import { describe, expect, test } from "vitest";
import { filesFor, installCommand, layersOf, sourceOf } from "./source";

const found = import.meta.glob("../*/index.tsx");
const slugs = Object.keys(found)
  .map((path) => path.split("/")[1] ?? "")
  .filter((slug) => slug !== "gallery");

describe("copying a component", () => {
  // filesFor throws on an import it cannot follow
  test.each(slugs)("%s brings every file it imports", (slug) => {
    const { paths, packages } = filesFor(layersOf(slug));
    expect(paths).toContain(`${slug}/index.tsx`);
    expect(paths.at(-1)).toBe("LICENSE");
    for (const path of paths) expect(sourceOf(path)).not.toBe("");
    expect(packages).toContain("@base-ui/react");
    expect(installCommand(packages)).not.toContain("latest");
  });

  test("what a stylesheet imports comes with it, and only the layers asked for", () => {
    const core = layersOf("date-picker").filter(({ name }) => name !== "Icons" && name !== "Motion");
    const { paths, packages } = filesFor(core);
    expect(paths).toEqual(
      expect.arrayContaining(["popover/popover.css", "calendar/calendar.css", "styles/tokens.css"]),
    );
    expect(packages).toEqual(["@base-ui/react", "@daypicker/react"]);
  });
});
