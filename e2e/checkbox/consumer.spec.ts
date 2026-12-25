import { expect, type Locator, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const box = (page: Page, name: string) => page.getByRole("checkbox", { name, exact: true });
const save = (page: Page) => page.getByRole("button", { name: "Save checkbox" });
// the sign is drawn with the borders of a pseudo element
const drawn = (control: Locator) =>
  control.locator('[data-part="checkbox-indicator"]').evaluate((element) => {
    const { borderTopWidth, borderRightWidth } = getComputedStyle(element, "::before");
    return [borderTopWidth, borderRightWidth];
  });

test.describe("style", () => {
  test("checkbox: takes the tokens, ticked, focused and refused", async ({ page }) => {
    await page.goto(app("&app=accent"));
    const terms = box(page, "Checkbox terms");
    await expect(terms).toHaveCSS("width", "20px");
    await expect(terms).toHaveCSS("background-color", "rgb(255, 255, 255)");
    // by keyboard: after a press with the mouse, Firefox draws no focus ring on what a script focuses
    await save(page).press("Enter");
    await expect(terms).toBeFocused();
    await expect(terms).toHaveCSS("border-top-color", "rgb(185, 28, 28)");
    await terms.press(" ");
    await expect(terms).toHaveCSS("background-color", "rgb(1, 2, 3)");
    await expect(terms).toHaveCSS("outline-color", "rgb(1, 2, 3)");
  });

  test("checkbox: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(box(page, "Checkbox terms")).toHaveCSS("background-color", "rgb(28, 28, 31)");
  });

  test("checkbox: a tick and a dash are drawn, with no icon", async ({ page }) => {
    await page.goto(app());
    const rope = box(page, "Checkbox rope");
    await rope.click();
    await expect.poll(() => drawn(rope)).toEqual(["0px", "2px"]);
    await expect.poll(() => drawn(box(page, "Checkbox all gear"))).toEqual(["2px", "0px"]);
  });

  test("checkbox: a mixed box shows a dash, not its icon", async ({ page }) => {
    await page.goto(app());
    const mixed = box(page, "Checkbox mixed");
    await expect(mixed.locator("svg")).toBeHidden();
    await expect.poll(() => drawn(mixed)).toEqual(["2px", "0px"]);
  });

  test("checkbox: the app's classes win", async ({ page }) => {
    await page.goto(app());
    await expect(box(page, "Checkbox restyled")).toHaveCSS("border-top-left-radius", "0px");
    await expect(box(page, "Checkbox terms")).toHaveCSS("border-top-left-radius", "4px");
  });

  test("checkbox: as the trigger of a tooltip it keeps its look", async ({ page }) => {
    await page.goto(app());
    const hinted = box(page, "Checkbox hinted");
    await expect(hinted).toHaveCSS("width", "20px");
    await expect(hinted).toHaveCSS("border-top-width", "1px");
  });

  test("checkbox: in a disabled Fieldset with no Field it is dimmed, and no press reaches it", async ({ page }) => {
    await page.goto(app());
    const outside = box(page, "Checkbox outside a field");
    await expect(outside).toHaveCSS("opacity", "0.5");
    await expect(outside).toHaveCSS("pointer-events", "none");
    // forced: Playwright waits for a label whose control is disabled
    await page.getByText("Checkbox outside a field").click({ force: true });
    await outside.click({ force: true });
    await expect(outside).not.toBeChecked();
  });

  test("checkbox: a long label wraps on a narrow screen, and the box keeps its size", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    const long = page.getByRole("checkbox", { name: /^Checkbox long/ });
    await expect(long).toHaveCSS("width", "20px");
    const edges = await page
      .locator("[data-checkbox]")
      .locator("xpath=..")
      .evaluateAll((all) => all.map((label) => label.getBoundingClientRect().right));
    expect(Math.max(...edges)).toBeLessThanOrEqual(320);
  });

  test.describe("with a finger", () => {
    test.use({ hasTouch: true });

    test("checkbox: larger, with a larger target still", async ({ page }) => {
      await page.goto(app());
      const terms = box(page, "Checkbox terms");
      await expect(terms).toHaveCSS("width", "24px");
      const target = await terms.evaluate((element) => getComputedStyle(element, "::after").width);
      expect(Number.parseFloat(target)).toBeGreaterThanOrEqual(40);
    });
  });

  test("checkbox: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    const terms = box(page, "Checkbox terms");
    await terms.click();
    await expect(terms).toHaveCSS("transition-property", "none");
    await expect(terms.locator('[data-part="checkbox-indicator"]')).toHaveCSS("transition-property", "none");
  });
});

test.describe("security", () => {
  test("checkbox: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await save(page).click();
      await box(page, "Checkbox terms").click();
      await box(page, "Checkbox all gear").click();
      await save(page).click();
      await expect(page.getByText('{"terms":true,"gear":["rope","lamp"]}')).toBeVisible();
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("checkbox: 500 of them arrive and a parent ticks them quickly", async ({ page }) => {
    await page.goto(app());
    let start = Date.now();
    await page.getByRole("button", { name: "Checkbox add many" }).click();
    await expect(box(page, "Checkbox row 499")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    start = Date.now();
    await box(page, "Checkbox every row").click();
    await expect(box(page, "Checkbox row 499")).toBeChecked();
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("checkbox: ticking and unticking adds no nodes", async ({ page }) => {
    await page.goto(app());
    const rope = box(page, "Checkbox rope");
    const sign = rope.locator('[data-part="checkbox-indicator"]');
    const cycle = async () => {
      await rope.click();
      await expect(sign).toHaveCount(1);
      await rope.click();
      await expect(sign).toHaveCount(0);
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
