import { expect, type Page, test } from "@playwright/test";
import { app, insideNarrowScreen, nodeCount, violations } from "../shared";

const popup = '[data-part="dialog-popup"][data-open]';
const open = async (page: Page, name: string) => {
  await page.getByRole("button", { name, exact: true }).press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
};
const close = async (page: Page) => {
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
};

test.describe("style", () => {
  test("dialog: takes the tokens, over a dimmed page", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await open(page, "Dialog plain");
    await expect(page.getByRole("button", { name: "Dialog done" })).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    await expect(page.locator(popup)).toHaveCSS("border-top-width", "1px");
    await expect(page.locator(popup)).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(page.locator('[data-part="dialog-backdrop"]')).toHaveCSS("background-color", "rgba(24, 24, 27, 0.45)");
    await expect(page.locator('[data-part="dialog-viewport"]')).toHaveCSS("position", "fixed");
  });

  test("dialog: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await open(page, "Dialog plain");
    await expect(page.locator(popup)).toHaveCSS("background-color", "rgb(28, 28, 31)");
    await expect(page.locator('[data-part="dialog-backdrop"]')).toHaveCSS("background-color", "rgba(0, 0, 0, 0.65)");
  });

  test("dialog: the app's classes win", async ({ page }) => {
    await page.goto(app());
    await open(page, "Dialog restyled");
    await expect(page.locator(popup)).toHaveCSS("padding-top", "40px");
    await expect(page.locator('[data-part="dialog-backdrop"]')).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  });

  test("dialog: stays inside a narrow screen, and a long one scrolls in it", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    await open(page, "Dialog plain");
    await insideNarrowScreen(page, "dialog-popup");
    // a word longer than the screen does not push the popup past it
    expect(await page.locator('[data-part="dialog-viewport"]').evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(
      0,
    );
    await close(page);
    await open(page, "Dialog thousand");
    await expect(page.getByRole("heading", { name: "Dialog thousand title" })).toBeInViewport();
    await page.getByRole("button", { name: "Dialog end" }).scrollIntoViewIfNeeded();
    await expect(page.getByRole("button", { name: "Dialog end" })).toBeInViewport();
  });

  test("dialog: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await open(page, "Dialog plain");
    await expect(page.locator(popup)).toHaveCSS("transition-property", "none");
    await expect(page.locator('[data-part="dialog-backdrop"]')).toHaveCSS("transition-property", "none");
  });
});

test.describe("security", () => {
  test("dialog: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      for (const name of ["Dialog plain", "Dialog sprung", "Dialog thousand"]) {
        await open(page, name);
        await close(page);
      }
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("dialog: a thousand rows open quickly", async ({ page }) => {
    await page.goto(app());
    const start = Date.now();
    await open(page, "Dialog thousand");
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("dialog: opening and closing again and again adds no nodes", async ({ page }) => {
    await page.goto(app());
    const cycle = async () => {
      for (const name of ["Dialog plain", "Dialog sprung"]) {
        await open(page, name);
        await close(page);
        await expect(page.locator('[data-part="dialog-portal"]')).toHaveCount(0);
      }
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
