import { expect, type Page, test } from "@playwright/test";
import { app, insideNarrowScreen, nodeCount, violations } from "../shared";

const popup = '[data-part="alert-dialog-popup"][data-open]';
const open = async (page: Page, name: string) => {
  await page.getByRole("button", { name, exact: true }).press("Enter");
  await expect(page.getByRole("alertdialog")).toBeVisible();
};
const close = async (page: Page) => {
  await page.keyboard.press("Escape");
  await expect(page.getByRole("alertdialog")).toBeHidden();
};

test.describe("style", () => {
  test("alert dialog: takes the tokens, over a dimmed page", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await open(page, "AlertDialog plain");
    await expect(page.getByRole("button", { name: "AlertDialog keep" })).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    await expect(page.locator(popup)).toHaveCSS("border-top-width", "1px");
    await expect(page.locator(popup)).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(page.locator('[data-part="alert-dialog-backdrop"]')).toHaveCSS(
      "background-color",
      "rgba(24, 24, 27, 0.45)",
    );
    await expect(page.locator('[data-part="alert-dialog-viewport"]')).toHaveCSS("position", "fixed");
  });

  test("alert dialog: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await open(page, "AlertDialog plain");
    await expect(page.locator(popup)).toHaveCSS("background-color", "rgb(28, 28, 31)");
    await expect(page.locator('[data-part="alert-dialog-backdrop"]')).toHaveCSS(
      "background-color",
      "rgba(0, 0, 0, 0.65)",
    );
  });

  test("alert dialog: the app's classes win", async ({ page }) => {
    await page.goto(app());
    await open(page, "AlertDialog restyled");
    await expect(page.locator(popup)).toHaveCSS("padding-top", "40px");
    await expect(page.locator('[data-part="alert-dialog-backdrop"]')).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  });

  test("alert dialog: stays inside a narrow screen, and a long one scrolls in it", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    await open(page, "AlertDialog plain");
    await insideNarrowScreen(page, "alert-dialog-popup");
    // a word longer than the screen does not push the popup past it
    expect(
      await page.locator('[data-part="alert-dialog-viewport"]').evaluate((el) => el.scrollWidth - el.clientWidth),
    ).toBe(0);
    await close(page);
    await open(page, "AlertDialog thousand");
    await expect(page.getByRole("heading", { name: "AlertDialog thousand title" })).toBeInViewport();
    await page.getByRole("button", { name: "AlertDialog end" }).scrollIntoViewIfNeeded();
    await expect(page.getByRole("button", { name: "AlertDialog end" })).toBeInViewport();
  });

  test("alert dialog: asked from a Dialog, it is on top and takes the press", async ({ page }) => {
    await page.goto(app());
    await page.getByRole("button", { name: "AlertDialog under", exact: true }).click();
    await page.getByRole("button", { name: "AlertDialog over" }).click();
    await expect(page.getByRole("alertdialog")).toBeVisible();
    // a press beside it lands on neither
    await page.mouse.click(8, 8);
    await expect(page.getByRole("alertdialog")).toBeVisible();
    await page.getByRole("button", { name: "AlertDialog no" }).click();
    await expect(page.getByRole("alertdialog")).toBeHidden();
    await expect(page.getByRole("dialog", { name: "AlertDialog under title" })).toBeVisible();
  });

  test("alert dialog: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await open(page, "AlertDialog plain");
    await expect(page.locator(popup)).toHaveCSS("transition-property", "none");
    await expect(page.locator('[data-part="alert-dialog-backdrop"]')).toHaveCSS("transition-property", "none");
  });
});

test.describe("security", () => {
  test("alert dialog: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      for (const name of ["AlertDialog plain", "AlertDialog sprung", "AlertDialog thousand"]) {
        await open(page, name);
        await close(page);
      }
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("alert dialog: a thousand rows open quickly", async ({ page }) => {
    await page.goto(app());
    const start = Date.now();
    await open(page, "AlertDialog thousand");
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("alert dialog: opening and closing again and again adds no nodes", async ({ page }) => {
    await page.goto(app());
    const cycle = async () => {
      for (const name of ["AlertDialog plain", "AlertDialog sprung"]) {
        await open(page, name);
        await close(page);
        await expect(page.locator('[data-part="alert-dialog-portal"]')).toHaveCount(0);
      }
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
