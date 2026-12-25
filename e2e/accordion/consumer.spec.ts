import { expect, type Locator, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const trigger = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const panel = (page: Page, name: string) => page.getByRole("region", { name, exact: true });
const sign = (target: Locator) => target.locator('[data-part="accordion-icon"]');
const height = async (target: Locator) => (await target.boundingBox())?.height ?? 0;
const root = (page: Page, name: string) =>
  page.locator('[data-part="accordion-root"]').filter({ has: trigger(page, name) });

test.describe("style", () => {
  test("accordion: takes the tokens, and marks focus and what is out of use", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await expect(root(page, "Accordion restyled")).toHaveCSS("background-color", "rgb(255, 255, 255)");
    const first = trigger(page, "Accordion first");
    await first.focus();
    await page.keyboard.press("Enter");
    await expect(first).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    await expect(trigger(page, "Accordion out of use")).toHaveCSS("opacity", "0.5");
  });

  test("accordion: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(root(page, "Accordion restyled")).toHaveCSS("background-color", "rgb(28, 28, 31)");
  });

  test("accordion: a chevron is drawn with no icon, and only the open one turns", async ({ page }) => {
    await page.goto(app());
    const nest = trigger(page, "Accordion nest");
    await nest.click();
    const nested = trigger(page, "Accordion nested");
    await expect(sign(nest)).toHaveCSS("rotate", "180deg");
    await expect(sign(nested)).toHaveCSS("rotate", "none");
    const drawn = await sign(nested).evaluate((element) => getComputedStyle(element, "::before").borderRightStyle);
    expect(drawn).toBe("solid");
    await expect(sign(trigger(page, "Accordion first")).locator("svg")).toBeVisible();
  });

  test("accordion: the height is animated, and follows content that grows once open", async ({ page }) => {
    await page.goto(app());
    const content = panel(page, "Accordion first");
    await trigger(page, "Accordion first").click();
    await expect(content).toHaveCSS("transition-property", "height");
    await expect(content).not.toHaveAttribute("data-starting-style");
    await expect.poll(() => content.evaluate((element) => element.getAnimations().length)).toBe(0);
    const before = await height(content);
    await page.getByRole("button", { name: "Accordion more lines" }).click();
    await expect.poll(() => height(content)).toBeGreaterThan(before + 80);
    await trigger(page, "Accordion first").click();
    await expect(content).toHaveCount(0);
  });

  test("accordion: the app's classes win", async ({ page }) => {
    await page.goto(app());
    await expect(root(page, "Accordion restyled")).toHaveCSS("border-top-left-radius", "0px");
    await expect(trigger(page, "Accordion restyled")).toHaveCSS("font-weight", "400");
    await expect(trigger(page, "Accordion first")).toHaveCSS("font-weight", "600");
  });

  test("accordion: long words wrap on a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    const long = trigger(page, `Accordion ${"unbroken".repeat(12)}`);
    await long.click();
    for (const part of ["trigger", "icon", "body"]) {
      const edges = await page
        .locator(`[data-part="accordion-${part}"]`)
        .evaluateAll((all) =>
          all.map((element) => element.getBoundingClientRect().left + Math.max(element.scrollWidth, 0)),
        );
      expect(Math.max(...edges), part).toBeLessThanOrEqual(320);
    }
  });

  test("accordion: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    const first = trigger(page, "Accordion first");
    await first.click();
    await expect(panel(page, "Accordion first")).toHaveCSS("transition-property", "none");
    await expect(sign(first)).toHaveCSS("transition-property", "none");
    await first.click();
    await expect(panel(page, "Accordion first")).toHaveCount(0);
  });

  test("accordion: the browser opens a shut panel to reach what is in it", async ({ page, browserName }) => {
    test.skip(browserName === "webkit", "no hidden=until-found there yet: the panel is simply hidden");
    await page.goto(app());
    const searched = trigger(page, "Accordion searched");
    await expect(searched).toHaveAttribute("aria-expanded", "false");
    // a link into the content reveals it as find-in-page does, which no test can drive
    await page.evaluate(() => {
      location.hash = "accordion-deep";
    });
    await expect(searched).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByText("Accordion buried word")).toBeInViewport();
  });
});

test.describe("security", () => {
  test("accordion: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await trigger(page, "Accordion first").click();
      await expect(panel(page, "Accordion first")).toBeVisible();
      await trigger(page, "Accordion nest").click();
      await trigger(page, "Accordion nested").click();
      await expect(page.getByText("Accordion at the bottom")).toBeVisible();
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("accordion: 500 items arrive and one opens quickly", async ({ page }) => {
    await page.goto(app());
    let start = Date.now();
    await page.getByRole("button", { name: "Accordion add many" }).click();
    await expect(trigger(page, "Accordion row 499")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    start = Date.now();
    await trigger(page, "Accordion row 499").click();
    await expect(page.getByText("Inside Accordion row 499")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("accordion: opening and shutting adds no nodes", async ({ page }) => {
    await page.goto(app());
    const nest = trigger(page, "Accordion nest");
    const cycle = async () => {
      await nest.click();
      await expect(panel(page, "Accordion nest")).toHaveCount(1);
      await nest.click();
      await expect(panel(page, "Accordion nest")).toHaveCount(0);
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
