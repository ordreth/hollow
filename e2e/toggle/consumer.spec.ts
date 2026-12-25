import { expect, type Locator, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const control = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const paint = (target: Locator) => target.evaluate((element) => getComputedStyle(element).backgroundColor);

test.describe("style", () => {
  test("toggle: takes the tokens, pressed and focused", async ({ page }) => {
    await page.goto(app("&app=accent"));
    const pin = control(page, "Toggle pin");
    await expect(pin).toHaveCSS("height", "36px");
    await expect(pin).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await pin.press(" ");
    await expect(pin).toHaveCSS("border-top-color", "rgb(1, 2, 3)");
    await expect(pin).toHaveCSS("color", "rgb(1, 2, 3)");
    await expect(pin).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    await expect(pin).not.toHaveCSS("box-shadow", "none");
  });

  test("toggle: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(control(page, "Toggle pin")).toHaveCSS("background-color", "rgb(28, 28, 31)");
  });

  test("toggle: a sign alone makes a square", async ({ page }) => {
    await page.goto(app());
    const sign = control(page, "Toggle sign");
    await expect(sign).toHaveCSS("width", "38px");
    await expect(sign).toHaveCSS("height", "36px");
  });

  test("toggle: the app's classes win", async ({ page }) => {
    await page.goto(app());
    await expect(control(page, "Toggle restyled")).toHaveCSS("border-top-left-radius", "0px");
    await expect(control(page, "Toggle pin")).toHaveCSS("border-top-left-radius", "8px");
  });

  test("toggle: as the trigger of a tooltip it keeps its look", async ({ page }) => {
    await page.goto(app());
    const hinted = control(page, "Toggle hinted");
    await expect(hinted).toHaveCSS("height", "36px");
    await hinted.click();
    await expect(hinted).toHaveAttribute("aria-pressed", "true");
    await expect(hinted).not.toHaveCSS("box-shadow", "none");
  });

  test("toggle: out of use it is dimmed, also by a disabled Fieldset", async ({ page }) => {
    await page.goto(app());
    for (const name of ["Toggle shut", "Toggle in a fieldset"]) {
      await expect(control(page, name)).toBeDisabled();
      await expect(control(page, name)).toHaveCSS("opacity", "0.5");
    }
  });

  test("toggle: long words wrap on a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    const edges = await page
      .getByRole("button", { name: /^Toggle (long|unbroken)/ })
      .evaluateAll((all) => all.map((button) => button.getBoundingClientRect().right));
    expect(edges).toHaveLength(2);
    expect(Math.max(...edges)).toBeLessThanOrEqual(320);
  });

  test("toggle: forced colours tell a pressed one from the others", async ({ page, browserName }) => {
    test.skip(browserName === "webkit", "WebKit has no forced colours");
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto(app());
    expect(await paint(control(page, "Toggle held"))).not.toBe(await paint(control(page, "Toggle pin")));
  });

  test.describe("with a finger", () => {
    test.use({ hasTouch: true });

    test("toggle: large enough to hit", async ({ page }) => {
      await page.goto(app());
      await expect(control(page, "Toggle sign")).toHaveCSS("width", "44px");
      await expect(control(page, "Toggle sign")).toHaveCSS("height", "44px");
    });
  });

  test("toggle: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await expect(control(page, "Toggle pin")).toHaveCSS("transition-property", "none");
  });
});

test.describe("security", () => {
  test("toggle: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await control(page, "Toggle pin").click();
      await expect(control(page, "Toggle pin")).toHaveAttribute("aria-pressed", "true");
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("toggle: 500 of them arrive and one turns quickly", async ({ page }) => {
    await page.goto(app());
    let start = Date.now();
    await control(page, "Toggle add many").click();
    await expect(control(page, "Toggle row 499")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    start = Date.now();
    await control(page, "Toggle row 499").click();
    await expect(control(page, "Toggle row 499")).toHaveAttribute("aria-pressed", "true");
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("toggle: pressing it adds no nodes", async ({ page }) => {
    await page.goto(app());
    const pin = control(page, "Toggle restyled");
    const cycle = async () => {
      await pin.click();
      await expect(pin).toHaveAttribute("aria-pressed", "true");
      await pin.click();
      await expect(pin).toHaveAttribute("aria-pressed", "false");
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
