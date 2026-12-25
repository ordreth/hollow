import { expect, type Locator, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const bar = (page: Page, name: string) => page.getByRole("progressbar", { name, exact: true });
const part = (root: Locator, name: string) => root.locator(`[data-part="progress-${name}"]`);
const box = async (locator: Locator) => {
  const found = await locator.boundingBox();
  if (!found) throw new Error("nothing to measure");
  return found;
};

test.describe("style", () => {
  test("progress: takes the tokens", async ({ page }) => {
    await page.goto(app("&app=accent"));
    const plain = bar(page, "Progress plain");
    await expect(part(plain, "indicator")).toHaveCSS("background-color", "rgb(1, 2, 3)");
    await expect(part(plain, "track")).toHaveCSS("background-color", "rgb(212, 212, 216)");
  });

  test("progress: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(part(bar(page, "Progress plain"), "track")).toHaveCSS("background-color", "rgb(63, 63, 70)");
  });

  test("progress: the app's classes win", async ({ page }) => {
    await page.goto(app());
    await expect(part(bar(page, "Progress restyled"), "indicator")).toHaveCSS("border-top-left-radius", "0px");
    await expect(part(bar(page, "Progress plain"), "indicator")).not.toHaveCSS("border-top-left-radius", "0px");
  });

  test("progress: has a width of its own where nothing gives it one", async ({ page }) => {
    await page.goto(app());
    expect((await box(part(bar(page, "Progress unsized"), "track"))).width).toBe(192);
  });

  test("progress: fills to its value, from the right where the text runs that way", async ({ page }) => {
    await page.goto(app());
    for (const [name, side] of [
      ["Progress plain", 0],
      ["Progress mirrored", 1],
    ] as const) {
      const track = await box(part(bar(page, name), "track"));
      const filled = await box(part(bar(page, name), "indicator"));
      expect(filled.width / track.width, name).toBeCloseTo(0.4, 2);
      expect(filled.x + filled.width * side, name).toBeCloseTo(track.x + track.width * side, 0);
    }
  });

  test("progress: a long name stays inside a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    const wordy = page.getByRole("progressbar", { name: /^Progress with_a_very_long/ });
    for (const name of ["label", "value", "track"]) {
      const found = await box(part(wordy, name));
      expect(found.x + found.width, name).toBeLessThanOrEqual(320);
    }
  });

  test("progress: while it is not known, a piece keeps crossing", async ({ page }) => {
    await page.goto(app());
    const unknown = bar(page, "Progress unknown");
    await expect(part(unknown, "indicator")).toHaveCSS("animation-name", "ui-progress-cross");
    const track = await box(part(unknown, "track"));
    const piece = await box(part(unknown, "indicator"));
    expect(piece.width / track.width).toBeCloseTo(0.4, 2);
    expect(piece.height).toBe(track.height);
  });

  test("progress: reduced motion stops it, striped from end to end", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await expect(part(bar(page, "Progress plain"), "indicator")).toHaveCSS("transition-property", "none");
    await expect(part(bar(page, "Progress plain"), "indicator")).toHaveCSS("mask-image", "none");
    const unknown = bar(page, "Progress unknown");
    await expect(part(unknown, "indicator")).toHaveCSS("animation-name", "none");
    await expect(part(unknown, "indicator")).toHaveCSS("mask-image", /repeating-linear-gradient/);
    expect((await box(part(unknown, "indicator"))).width).toBe((await box(part(unknown, "track"))).width);
  });

  test("progress: stays visible with forced colors", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto(app());
    const plain = bar(page, "Progress plain");
    const colors = await Promise.all(
      [part(plain, "track"), part(plain, "indicator"), page.locator("body")].map((element) =>
        element.evaluate((node) => getComputedStyle(node).backgroundColor),
      ),
    );
    expect(new Set(colors).size).toBe(3);
  });
});

test.describe("security", () => {
  test("progress: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await page.getByRole("button", { name: "Progress more" }).click();
      await expect(bar(page, "Progress moving")).toHaveAttribute("aria-valuenow", "30");
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("progress: two hundred arrive quickly, and leave nothing behind", async ({ page }) => {
    await page.goto(app());
    const toggle = page.getByRole("button", { name: "Progress two hundred" });
    const before = await nodeCount(page);
    const start = Date.now();
    await toggle.press("Enter");
    await expect(bar(page, "Progress number 199")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    await toggle.press("Enter");
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
