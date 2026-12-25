import { expect, type Locator, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const meter = (page: Page, name: string) => page.getByRole("meter", { name, exact: true });
const part = (root: Locator, name: string) => root.locator(`[data-part="meter-${name}"]`);
const box = async (locator: Locator) => {
  const found = await locator.boundingBox();
  if (!found) throw new Error("nothing to measure");
  return found;
};

test.describe("style", () => {
  test("meter: takes the tokens", async ({ page }) => {
    await page.goto(app("&app=accent"));
    const plain = meter(page, "Meter plain");
    await expect(part(plain, "indicator")).toHaveCSS("background-color", "rgb(1, 2, 3)");
    await expect(part(plain, "track")).toHaveCSS("background-color", "rgb(212, 212, 216)");
  });

  test("meter: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(part(meter(page, "Meter plain"), "track")).toHaveCSS("background-color", "rgb(63, 63, 70)");
  });

  test("meter: the app's classes win", async ({ page }) => {
    await page.goto(app());
    await expect(part(meter(page, "Meter restyled"), "indicator")).toHaveCSS("border-top-left-radius", "0px");
    await expect(part(meter(page, "Meter plain"), "indicator")).not.toHaveCSS("border-top-left-radius", "0px");
  });

  test("meter: has a width of its own where nothing gives it one", async ({ page }) => {
    await page.goto(app());
    expect((await box(part(meter(page, "Meter unsized"), "track"))).width).toBe(192);
  });

  test("meter: fills to its value, from the right where the text runs that way", async ({ page }) => {
    await page.goto(app());
    for (const [name, side] of [
      ["Meter plain", 0],
      ["Meter mirrored", 1],
    ] as const) {
      const track = await box(part(meter(page, name), "track"));
      const filled = await box(part(meter(page, name), "indicator"));
      expect(filled.width / track.width, name).toBeCloseTo(0.4, 2);
      expect(filled.x + filled.width * side, name).toBeCloseTo(track.x + track.width * side, 0);
    }
  });

  test("meter: a long name stays inside a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    const wordy = page.getByRole("meter", { name: /^Meter with_a_very_long/ });
    for (const name of ["label", "value", "track"]) {
      const found = await box(part(wordy, name));
      expect(found.x + found.width, name).toBeLessThanOrEqual(320);
    }
  });

  test("meter: stays visible with forced colors", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto(app());
    const plain = meter(page, "Meter plain");
    const colors = await Promise.all(
      [part(plain, "track"), part(plain, "indicator"), page.locator("body")].map((element) =>
        element.evaluate((node) => getComputedStyle(node).backgroundColor),
      ),
    );
    expect(new Set(colors).size).toBe(3);
  });

  test("meter: reduced motion turns the CSS transition off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await expect(part(meter(page, "Meter plain"), "indicator")).toHaveCSS("transition-property", "none");
  });
});

test.describe("security", () => {
  test("meter: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await page.getByRole("button", { name: "Meter more" }).click();
      await expect(meter(page, "Meter moving")).toHaveAttribute("aria-valuenow", "30");
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("meter: two hundred arrive quickly, and leave nothing behind", async ({ page }) => {
    await page.goto(app());
    const toggle = page.getByRole("button", { name: "Meter two hundred" });
    const before = await nodeCount(page);
    const start = Date.now();
    await toggle.press("Enter");
    await expect(meter(page, "Meter number 199")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    await toggle.press("Enter");
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
