import { expect, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const list = (page: Page, name: string) => page.getByRole("tablist", { name, exact: true });
const tab = (page: Page, name: string) => page.getByRole("tab", { name, exact: true });
const mark = (page: Page, name: string) => list(page, name).locator('[data-part="tabs-indicator"]');
const box = async (locator: ReturnType<typeof tab>) => {
  const found = await locator.boundingBox();
  if (!found) throw new Error("not on screen");
  return found;
};
// the indicator has come to lie along a tab
const under = (page: Page, name: string, on: string) =>
  expect.poll(async () => Math.abs((await box(mark(page, name))).x - (await box(tab(page, on))).x)).toBeLessThan(1.5);

test.describe("style", () => {
  test("tabs: takes the tokens, and places the indicator", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await expect(mark(page, "Tabs flat")).toHaveCSS("background-color", "rgb(1, 2, 3)");
    await expect(mark(page, "Tabs flat")).toHaveCSS("height", "2px");
    await tab(page, "Tabs flat two").click();
    await under(page, "Tabs flat", "Tabs flat two");
    await tab(page, "Tabs flat two").press("ArrowRight");
    await expect(tab(page, "Tabs flat three")).toHaveCSS("outline-color", "rgb(1, 2, 3)");

    await expect(mark(page, "Tabs side")).toHaveCSS("width", "2px");
    await tab(page, "Tabs side one").press("ArrowDown");
    await expect
      .poll(async () => Math.abs((await box(mark(page, "Tabs side"))).y - (await box(tab(page, "Tabs side two"))).y))
      .toBeLessThan(1.5);
  });

  test("tabs: the app's own classes win", async ({ page }) => {
    await page.goto(app());
    await expect(tab(page, "Tabs square")).toHaveCSS("border-top-left-radius", "0px");
    await expect(tab(page, "Tabs round")).toHaveCSS("border-top-left-radius", "8px");
    await expect(mark(page, "Tabs own")).toHaveCSS("height", "4px");
  });

  test("tabs: fits a narrow screen, and scrolls to what has focus", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    for (const name of ["Tabs flat", "Tabs side", "Tabs months"]) {
      const found = await box(list(page, name));
      expect(found.x + found.width).toBeLessThanOrEqual(320);
    }
    await tab(page, "Tabs month 1").focus();
    await page.keyboard.press("End");
    await expect(tab(page, "Tabs month 12")).toBeFocused();
    await expect(tab(page, "Tabs month 12")).toBeInViewport({ ratio: 0.99 });
    await page.keyboard.press("Enter");
    await under(page, "Tabs months", "Tabs month 12");
  });

  test("tabs: the indicator moves by CSS, and not with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(app());
    await expect(mark(page, "Tabs flat")).toHaveCSS("transition-property", "translate, width, height");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(mark(page, "Tabs flat")).toHaveCSS("transition-property", "none");
    await expect(tab(page, "Tabs flat one")).toHaveCSS("transition-property", "none");
  });
});

test.describe("security", () => {
  test("tabs: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await tab(page, "Tabs flat three").click();
      // placed by styles that the policy lets through
      await under(page, "Tabs flat", "Tabs flat three");
      await tab(page, "Tabs side one").press("ArrowDown");
      await expect(tab(page, "Tabs side two")).toHaveAttribute("aria-selected", "true");
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("tabs: 500 tabs arrive and answer quickly", async ({ page }) => {
    await page.goto(app());
    let start = Date.now();
    await page.getByRole("button", { name: "Tabs add many" }).click();
    await expect(tab(page, "Tabs row 499")).toBeAttached();
    expect(Date.now() - start).toBeLessThan(3000);
    start = Date.now();
    await tab(page, "Tabs row 0").press("End");
    await page.keyboard.press("Enter");
    await expect(tab(page, "Tabs row 499")).toHaveAttribute("aria-selected", "true");
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("tabs: choosing back and forth adds no nodes", async ({ page }) => {
    await page.goto(app());
    const cycle = async () => {
      await tab(page, "Tabs flat two").click();
      await expect(page.getByText("Tabs flat two panel")).toBeVisible();
      await tab(page, "Tabs flat one").click();
      await expect(page.getByText("Tabs flat one panel")).toBeVisible();
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
