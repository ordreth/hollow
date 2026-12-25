import { expect, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });

test.describe("style", () => {
  test("button: takes the tokens", async ({ page }) => {
    await page.goto(app("&app=accent"));
    const plain = button(page, "Button plain");
    await expect(plain).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(plain).toHaveCSS("border-top-width", "1px");
    await expect(button(page, "Button primary")).toHaveCSS("background-color", "rgb(1, 2, 3)");
    await plain.focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    await expect(plain).toHaveCSS("outline-color", "rgb(1, 2, 3)");
  });

  test("button: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(button(page, "Button plain")).toHaveCSS("background-color", "rgb(28, 28, 31)");
  });

  test("button: the app's classes win", async ({ page }) => {
    await page.goto(app());
    const restyled = button(page, "Button restyled");
    await expect(restyled).toHaveCSS("padding-left", "40px");
    await expect(restyled).toHaveCSS("border-top-left-radius", "0px");
  });

  test("button: as the trigger of another component it keeps its own look", async ({ page }) => {
    await page.goto(app());
    for (const name of ["Button plain", "Button window", "Button actions", "Button why"]) {
      await expect(button(page, name), name).toHaveCSS("padding", "6px 14px");
      await expect(button(page, name), name).toHaveCSS("min-height", "36px");
    }
    await button(page, "Button window").press("Enter");
    // a variant holds against the dialog's own stylesheet
    await expect(button(page, "Button window done")).toHaveCSS("background-color", "rgb(43, 69, 255)");
    // and a button that is only its sign, against the dialog's own look for one
    await expect(button(page, "Button window cross")).toHaveCSS("border-top-width", "1px");
    await expect(button(page, "Button window cross")).toHaveCSS("padding", "6px");
  });

  test("button: a link borrows the look and stays a link", async ({ page }) => {
    await page.goto(app());
    const link = page.getByRole("link", { name: "Button link", exact: true });
    await expect(link).toHaveCSS("display", "flex");
    await expect(link).toHaveCSS("border-top-width", "1px");
    await expect(link).toHaveCSS("text-decoration-line", "none");
  });

  test("button: one that is only its sign is square, and as tall as one with words", async ({ page }) => {
    await page.goto(app());
    const box = await button(page, "Button print").boundingBox();
    expect([box?.width, box?.height]).toEqual([36, 36]);
    expect((await button(page, "Button plain").boundingBox())?.height).toBe(36);
  });

  test.describe("with a finger", () => {
    test.use({ hasTouch: true });

    test("button: one that is only its sign is larger", async ({ page }) => {
      await page.goto(app());
      await expect(button(page, "Button print")).toHaveCSS("min-width", "44px");
    });
  });

  test("button: stays inside a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    const box = await page.getByRole("button", { name: /^Button Administrator/ }).boundingBox();
    expect((box?.x ?? -1) >= 0 && (box?.x ?? 0) + (box?.width ?? 999) <= 320).toBe(true);
  });

  test("button: the spinner turns, and reduced motion stops it", async ({ page }) => {
    await page.goto(app());
    const spinner = button(page, "Button busy").locator("[data-spin]");
    await expect(spinner).toHaveCSS("animation-name", "ui-button-spin");
    await expect(button(page, "Button busy")).toHaveCSS("cursor", "progress");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(spinner).toHaveCSS("animation-name", "none");
  });
});

test.describe("beside other components", () => {
  test("button: a disabled one that keeps the focus does not send its form", async ({ page }) => {
    await page.goto(app());
    await page.getByRole("textbox", { name: "Button field" }).press("Enter");
    const stuck = button(page, "Button stuck");
    await stuck.press("Enter");
    await stuck.press(" ");
    await stuck.click({ force: true });
    await expect(stuck).toBeFocused();
    await expect(page.getByText("Button sent 0")).toBeVisible();
  });

  test("button: a disabled menu button keeps the focus and opens nothing", async ({ page }) => {
    await page.goto(app());
    const waiting = button(page, "Button waiting");
    for (const key of ["Enter", " ", "ArrowDown", "ArrowUp"]) await waiting.press(key);
    await waiting.click({ force: true });
    await expect(waiting).toBeFocused();
    await expect(waiting).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("menu")).toHaveCount(0);
    // the one next to it, enabled, does open
    await button(page, "Button actions").press("Enter");
    await expect(page.getByRole("menuitem", { name: "Button item copy" })).toBeFocused();
  });

  test("button: a disabled one can still say why in a tooltip", async ({ page }) => {
    await page.goto(app());
    const why = button(page, "Button why");
    const tip = page.getByText("Button why: nothing is chosen");
    await button(page, "Button waiting").focus();
    await page.keyboard.press("Tab");
    await expect(why).toBeFocused();
    await expect(tip).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(tip).toBeHidden();
    await why.blur();
    await why.hover({ force: true });
    await expect(tip).toBeVisible();
  });
});

test.describe("security", () => {
  test("button: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await button(page, "Button plain").click();
      await button(page, "Button window").press("Enter");
      await button(page, "Button window done").press("Enter");
      await expect(page.getByRole("dialog")).toBeHidden();
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("button: a thousand arrive quickly, and leave nothing behind", async ({ page }) => {
    await page.goto(app());
    const toggle = button(page, "Button thousand");
    const before = await nodeCount(page);
    const start = Date.now();
    await toggle.press("Enter");
    await expect(page.getByText("Button number 999", { exact: true })).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    await toggle.press("Enter");
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
