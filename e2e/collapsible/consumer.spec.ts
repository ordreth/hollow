import { expect, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const trigger = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const panel = (page: Page, text: string) => page.locator('[data-part="collapsible-panel"]', { hasText: text });

test.describe("style", () => {
  test("collapsible: takes the tokens, and marks focus and what is out of use", async ({ page }) => {
    await page.goto(app("&app=accent"));
    const plain = trigger(page, "Collapsible plain");
    await expect(plain).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await plain.focus();
    await page.keyboard.press("Enter");
    await expect(plain).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    await expect(trigger(page, "Collapsible out of use")).toHaveCSS("opacity", "0.5");
  });

  test("collapsible: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(trigger(page, "Collapsible plain")).toHaveCSS("background-color", "rgb(28, 28, 31)");
  });

  test("collapsible: a chevron is drawn with no icon, and turns over", async ({ page }) => {
    await page.goto(app());
    const plain = trigger(page, "Collapsible plain");
    const sign = plain.locator('[data-part="collapsible-icon"]');
    expect(await sign.evaluate((element) => getComputedStyle(element, "::before").borderRightStyle)).toBe("solid");
    await plain.click();
    await expect(sign).toHaveCSS("rotate", "180deg");
    await expect(panel(page, "Collapsible plain content")).toHaveCSS("transition-property", "height");
  });

  test("collapsible: the app's classes win", async ({ page }) => {
    await page.goto(app());
    await expect(trigger(page, "Collapsible restyled")).toHaveCSS("border-top-left-radius", "0px");
    await expect(trigger(page, "Collapsible plain")).toHaveCSS("border-top-left-radius", "8px");
  });

  test("collapsible: rendered as a Button it looks like one, and still opens", async ({ page }) => {
    await page.goto(app());
    const button = trigger(page, "Collapsible as a button");
    await expect(button).toHaveAttribute("data-button", "");
    await button.click();
    await expect(page.getByText("Collapsible button content")).toBeVisible();
  });

  test("collapsible: long words wrap on a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    const long = trigger(page, `Collapsible ${"unbroken".repeat(12)}`);
    await long.click();
    for (const target of [long, panel(page, "endless")]) {
      const edge = await target.evaluate((element) => element.getBoundingClientRect().left + element.scrollWidth);
      expect(edge).toBeLessThanOrEqual(320);
    }
  });

  test("collapsible: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    const plain = trigger(page, "Collapsible plain");
    await plain.click();
    await expect(panel(page, "Collapsible plain content")).toHaveCSS("transition-property", "none");
    await expect(plain.locator('[data-part="collapsible-icon"]')).toHaveCSS("transition-property", "none");
    await plain.click();
    await expect(panel(page, "Collapsible plain content")).toHaveCount(0);
  });

  test("collapsible: the browser opens a shut part to reach what is in it", async ({ page, browserName }) => {
    test.skip(browserName === "webkit", "no hidden=until-found there yet: the panel is simply hidden");
    await page.goto(app());
    const searched = trigger(page, "Collapsible searched");
    await expect(searched).toHaveAttribute("aria-expanded", "false");
    // a link into the content reveals it as find-in-page does, which no test can drive
    await page.evaluate(() => {
      location.hash = "collapsible-deep";
    });
    await expect(searched).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByText("Collapsible buried word")).toBeInViewport();
  });
});

test.describe("security", () => {
  test("collapsible: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await trigger(page, "Collapsible plain").click();
      await expect(page.getByText("Collapsible plain content")).toBeVisible();
      await trigger(page, "Collapsible plain").click();
      await expect(page.getByText("Collapsible plain content")).toHaveCount(0);
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("collapsible: 500 of them arrive and one opens quickly", async ({ page }) => {
    await page.goto(app());
    let start = Date.now();
    await page.getByRole("button", { name: "Collapsible add many" }).click();
    await expect(trigger(page, "Collapsible row 499")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    start = Date.now();
    await trigger(page, "Collapsible row 499").click();
    await expect(page.getByText("Inside Collapsible row 499")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("collapsible: opening and shutting adds no nodes", async ({ page }) => {
    await page.goto(app());
    const plain = trigger(page, "Collapsible plain");
    const cycle = async () => {
      await plain.click();
      await expect(panel(page, "Collapsible plain content")).toHaveCount(1);
      await plain.click();
      await expect(panel(page, "Collapsible plain content")).toHaveCount(0);
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
