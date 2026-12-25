import { expect, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const radio = (page: Page, name: string) => page.getByRole("radio", { name, exact: true });
const save = (page: Page) => page.getByRole("button", { name: "Save radio" });
const plan = (page: Page) => page.getByRole("radiogroup", { name: "Radio plan" });

test.describe("style", () => {
  test("radio-group: takes the tokens, and an invalid one is marked", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await expect(radio(page, "Radio free")).toHaveCSS("width", "20px");
    await save(page).click();
    await expect(radio(page, "Radio paid")).toHaveCSS("border-top-color", "rgb(185, 28, 28)");
    await radio(page, "Radio free").press(" ");
    await expect(radio(page, "Radio free")).toHaveCSS("border-top-color", "rgb(1, 2, 3)");
    await expect(radio(page, "Radio free")).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    await expect(radio(page, "Radio free").locator('[data-part="radio-group-indicator"]')).toHaveCSS(
      "background-color",
      "rgb(1, 2, 3)",
    );
  });

  test("radio-group: the app's own classes win", async ({ page }) => {
    await page.goto(app());
    await expect(radio(page, "Radio square")).toHaveCSS("border-top-left-radius", "0px");
    await expect(radio(page, "Radio round")).toHaveCSS("border-top-left-radius", "50%");
  });

  test("radio-group: fits a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    await save(page).click();
    const parts = plan(page).locator('[data-part^="field-"]');
    const edges = await parts.evaluateAll((all) => all.map((part) => part.getBoundingClientRect().right));
    expect(Math.max(...edges)).toBeLessThanOrEqual(320);
  });

  test("radio-group: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await expect(radio(page, "Radio round")).toHaveCSS("transition-property", "none");
    await expect(radio(page, "Radio round").locator('[data-part="radio-group-indicator"]')).toHaveCSS(
      "transition-property",
      "none",
    );
  });
});

test.describe("security", () => {
  test("radio-group: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await save(page).click();
      await radio(page, "Radio free").press(" ");
      await radio(page, "Radio free").press("ArrowDown");
      await expect(radio(page, "Radio paid")).toBeChecked();
      await expect(plan(page)).not.toHaveAttribute("aria-invalid");
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("radio-group: 500 choices arrive and answer quickly", async ({ page }) => {
    await page.goto(app());
    let start = Date.now();
    await page.getByRole("button", { name: "Radio add many" }).click();
    await expect(radio(page, "Radio row 499")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    start = Date.now();
    await radio(page, "Radio row 0").press("ArrowUp");
    await expect(radio(page, "Radio row 499")).toBeChecked();
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("radio-group: choosing back and forth adds no nodes", async ({ page }) => {
    await page.goto(app());
    const marks = page.getByRole("radiogroup", { name: "Radio own" }).locator('[data-part="radio-group-indicator"]');
    const cycle = async () => {
      await radio(page, "Radio square").click();
      await expect(marks).toHaveCount(1);
      await radio(page, "Radio round").click();
      await expect(marks).toHaveCount(1);
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
