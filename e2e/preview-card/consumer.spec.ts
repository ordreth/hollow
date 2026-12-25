import { expect, type Page, test } from "@playwright/test";
import { app, insideNarrowScreen, nodeCount, violations } from "../shared";

const popup = (page: Page) => page.locator('[data-part="preview-card-popup"][data-open]');
const link = (page: Page, name: string) => page.getByRole("link", { name, exact: true });
const open = async (page: Page, name: string) => {
  await link(page, name).focus();
  await expect(popup(page)).toBeVisible();
};
const close = async (page: Page) => {
  await page.keyboard.press("Escape");
  await expect(popup(page)).toBeHidden();
};

test.describe("style", () => {
  test("preview card: has its looks, takes the tokens, and lets the app's classes win", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await open(page, "PreviewCard plain");
    await expect(popup(page)).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(popup(page)).toHaveCSS("color", "rgb(24, 24, 27)");
    await expect(popup(page)).toHaveCSS("padding-top", "16px");
    await expect(popup(page).locator('[data-part="preview-card-arrow"]')).toHaveCSS("width", "10px");
    await expect(link(page, "PreviewCard plain")).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    await close(page);

    await open(page, "PreviewCard styled");
    await expect(popup(page)).toHaveCSS("padding-top", "32px");
    await expect(link(page, "PreviewCard styled")).toHaveCSS("text-decoration-line", "none");
  });

  test("preview card: long words wrap and stay inside a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    for (const name of ["PreviewCard broad", "PreviewCard second"]) {
      await open(page, name);
      await insideNarrowScreen(page, "preview-card-popup");
      expect(await popup(page).evaluate((element) => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(0);
      await close(page);
    }
  });

  test("preview card: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    // hover, not focus: a focus is instant whatever the preference
    await link(page, "PreviewCard first").hover();
    await expect(popup(page)).toBeVisible();
    await expect(popup(page)).toHaveCSS("transition-property", "none");
    await expect(page.locator('[data-part="preview-card-positioner"]')).toHaveCSS("transition-property", "none");
  });

  // why the card must not be the only way to anything
  test("preview card: the keyboard passes a link inside it by", async ({ page }) => {
    await page.goto(app());
    await open(page, "PreviewCard holding");
    await expect(link(page, "PreviewCard held")).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("button", { name: "PreviewCard crowd" })).toBeFocused();
    await expect(popup(page)).toBeHidden();
  });
});

test.describe("security", () => {
  test("preview card: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      for (const name of ["PreviewCard spring", "PreviewCard plain", "PreviewCard first", "PreviewCard second"]) {
        await open(page, name);
        await close(page);
      }
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("preview card: 500 of them arrive and answer quickly", async ({ page }) => {
    await page.goto(app());
    let start = Date.now();
    // by keyboard: after a click, a focus made by script opens no card
    await page.getByRole("button", { name: "PreviewCard crowd" }).press("Enter");
    await expect(link(page, "PreviewCard no. 499")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    start = Date.now();
    await open(page, "PreviewCard no. 250");
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("preview card: opening and closing again and again adds no nodes", async ({ page }) => {
    await page.goto(app());
    const cycle = async () => {
      for (const name of ["PreviewCard spring", "PreviewCard first", "PreviewCard second"]) {
        await open(page, name);
        await close(page);
      }
    };
    await cycle();
    await expect(page.locator('[data-part="preview-card-positioner"]')).toHaveCount(0);
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
