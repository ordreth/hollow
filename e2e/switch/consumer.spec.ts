import { expect, type Locator, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const control = (page: Page, name: string) => page.getByRole("switch", { name, exact: true });
const save = (page: Page) => page.getByRole("button", { name: "Save switch" });
const thumb = (target: Locator) => target.locator('[data-part="switch-thumb"]');
// how far the knob is from the left end of its track, and from the right end
const knob = (target: Locator) =>
  target.evaluate((element) => {
    const track = element.getBoundingClientRect();
    const inside = element.querySelector('[data-part="switch-thumb"]')?.getBoundingClientRect();
    return inside ? [Math.round(inside.left - track.left), Math.round(track.right - inside.right)] : [];
  });

test.describe("style", () => {
  test("switch: takes the tokens, on, focused and refused", async ({ page }) => {
    await page.goto(app("&app=accent"));
    const power = control(page, "Switch power");
    await expect(power).toHaveCSS("width", "40px");
    await expect(power).toHaveCSS("height", "24px");
    await expect(thumb(power)).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await save(page).click();
    await expect(power).toBeFocused();
    await expect(power).toHaveCSS("border-top-color", "rgb(185, 28, 28)");
    await power.press(" ");
    await expect(power).toHaveCSS("background-color", "rgb(1, 2, 3)");
    await expect(power).toHaveCSS("outline-color", "rgb(1, 2, 3)");
  });

  test("switch: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(thumb(control(page, "Switch power"))).toHaveCSS("background-color", "rgb(28, 28, 31)");
  });

  test("switch: its description is linked to it and starts under the words", async ({ page }) => {
    await page.goto(app());
    const power = control(page, "Switch power");
    await expect(power).toHaveAccessibleDescription("Switch about the power");
    await expect(page.getByText("Switch about the power")).toHaveCSS("padding-left", "48px");
  });

  test("switch: the knob goes from one end to the other", async ({ page }) => {
    await page.goto(app());
    const power = control(page, "Switch power");
    await expect.poll(() => knob(power)).toEqual([2, 18]);
    await power.click();
    await expect.poll(() => knob(power)).toEqual([18, 2]);
  });

  test("switch: in right-to-left text on is at the left", async ({ page }) => {
    await page.goto(app());
    const mirrored = control(page, "Switch mirrored");
    await expect.poll(() => knob(mirrored)).toEqual([2, 18]);
    await mirrored.click();
    await expect.poll(() => knob(mirrored)).toEqual([18, 2]);
  });

  test("switch: the app's classes win", async ({ page }) => {
    await page.goto(app());
    await expect(control(page, "Switch restyled")).toHaveCSS("border-top-left-radius", "0px");
    await expect(control(page, "Switch power")).toHaveCSS("border-top-left-radius", "24px");
  });

  test("switch: as the trigger of a tooltip it keeps its look", async ({ page }) => {
    await page.goto(app());
    const hinted = control(page, "Switch hinted");
    await expect(hinted).toHaveCSS("width", "40px");
    await expect.poll(() => knob(hinted)).toEqual([2, 18]);
  });

  test("switch: in a disabled Fieldset with no Field it is dimmed, and no press reaches it", async ({ page }) => {
    await page.goto(app());
    const outside = control(page, "Switch outside a field");
    await expect(outside).toHaveCSS("opacity", "0.5");
    await expect(outside).toHaveCSS("pointer-events", "none");
    // forced: Playwright waits for a label whose control is disabled
    await page.getByText("Switch outside a field").click({ force: true });
    await outside.click({ force: true });
    await expect(outside).not.toBeChecked();
  });

  test("switch: a long label wraps on a narrow screen, and the switch keeps its size", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    const long = page.getByRole("switch", { name: /^Switch long/ });
    await expect(long).toHaveCSS("width", "40px");
    const edges = await page
      .locator("[data-switch]")
      .locator("xpath=..")
      .evaluateAll((all) => all.map((label) => label.getBoundingClientRect().right));
    expect(Math.max(...edges)).toBeLessThanOrEqual(320);
  });

  test("switch: forced colours keep the knob and tell on from off", async ({ page, browserName }) => {
    test.skip(browserName === "webkit", "WebKit has no forced colours");
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto(app());
    const power = control(page, "Switch power");
    const paint = (target: Locator) => target.evaluate((element) => getComputedStyle(element).backgroundColor);
    const off = await paint(power);
    expect(await paint(thumb(power))).not.toBe(off);
    await power.click();
    await expect.poll(() => paint(power)).not.toBe(off);
    await expect.poll(async () => (await paint(thumb(power))) === (await paint(power))).toBe(false);
  });

  test.describe("with a finger", () => {
    test.use({ hasTouch: true });

    test("switch: larger, with a larger target still", async ({ page }) => {
      await page.goto(app());
      const power = control(page, "Switch power");
      await expect(power).toHaveCSS("width", "48px");
      const target = await power.evaluate((element) => getComputedStyle(element, "::after").height);
      expect(Number.parseFloat(target)).toBeGreaterThanOrEqual(40);
    });
  });

  test("switch: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    const power = control(page, "Switch power");
    await power.click();
    await expect(power).toHaveCSS("transition-property", "none");
    await expect(thumb(power)).toHaveCSS("transition-property", "none");
  });
});

test.describe("security", () => {
  test("switch: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await save(page).click();
      await control(page, "Switch power").click();
      await save(page).click();
      await expect(page.getByText('{"power":true}')).toBeVisible();
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("switch: 500 of them arrive and one turns quickly", async ({ page }) => {
    await page.goto(app());
    let start = Date.now();
    await page.getByRole("button", { name: "Switch add many" }).click();
    await expect(control(page, "Switch row 499")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    start = Date.now();
    await control(page, "Switch row 499").click();
    await expect(control(page, "Switch row 499")).toBeChecked();
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("switch: turning it on and off adds no nodes", async ({ page }) => {
    await page.goto(app());
    const power = control(page, "Switch restyled");
    const cycle = async () => {
      await power.click();
      await expect(power).toBeChecked();
      await power.click();
      await expect(power).not.toBeChecked();
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
