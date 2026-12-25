import { expect, type Page, test } from "@playwright/test";
import { app, insideNarrowScreen, nodeCount, violations } from "../shared";

const popup = '[data-part="drawer-popup"][data-open]';
const open = async (page: Page, name: string) => {
  await page.getByRole("button", { name, exact: true }).press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
};
const close = async (page: Page) => {
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
};

test.describe("style", () => {
  test("drawer: takes the tokens, on its edge over a dimmed page", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await open(page, "Drawer plain");
    // the drawer itself has the focus at first
    await expect(page.locator(popup)).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("button", { name: "Drawer done" })).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    await expect(page.locator(popup)).toHaveCSS("border-top-width", "1px");
    await expect(page.locator(popup)).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(page.locator('[data-part="drawer-backdrop"]')).toHaveCSS("background-color", "rgba(24, 24, 27, 0.45)");
    await expect(page.locator('[data-part="drawer-viewport"]')).toHaveCSS("position", "fixed");
    const height = page.viewportSize()?.height;
    await expect
      .poll(async () => {
        const box = await page.locator(popup).boundingBox();
        return box && Math.round(box.y + box.height);
      })
      .toBe(height);
  });

  test("drawer: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await open(page, "Drawer plain");
    await expect(page.locator(popup)).toHaveCSS("background-color", "rgb(28, 28, 31)");
    await expect(page.locator('[data-part="drawer-backdrop"]')).toHaveCSS("background-color", "rgba(0, 0, 0, 0.65)");
  });

  test("drawer: the app's classes win", async ({ page }) => {
    await page.goto(app());
    await open(page, "Drawer restyled");
    await expect(page.locator(popup)).toHaveCSS("padding-top", "40px");
    await expect(page.locator('[data-part="drawer-backdrop"]')).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  });

  test("drawer: stays inside a narrow screen, and a long Body scrolls in it", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    for (const name of ["Drawer plain", "Drawer sided"]) {
      await open(page, name);
      await insideNarrowScreen(page, "drawer-popup");
      // a word longer than the screen does not widen it
      expect(await page.locator(popup).evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
      await close(page);
    }
    await open(page, "Drawer thousand");
    await expect(page.getByRole("heading", { name: "Drawer thousand title" })).toBeInViewport();
    await expect(page.getByRole("button", { name: "Drawer end" })).toBeInViewport();
    const body = page.locator('[data-part="drawer-body"]');
    expect(await body.evaluate((el) => el.scrollHeight - el.clientHeight)).toBeGreaterThan(0);
  });

  test("drawer: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await open(page, "Drawer indented");
    for (const part of ["popup", "backdrop", "indent"])
      await expect(page.locator(`[data-part="drawer-${part}"]`)).toHaveCSS("transition-property", "none");
  });
});

test.describe("security", () => {
  test("drawer: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      for (const name of ["Drawer plain", "Drawer sided", "Drawer thousand", "Drawer indented"]) {
        await open(page, name);
        await close(page);
      }
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("drawer: a thousand rows open quickly", async ({ page }) => {
    await page.goto(app());
    const start = Date.now();
    await open(page, "Drawer thousand");
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("drawer: opening and closing again and again adds no nodes", async ({ page }) => {
    await page.goto(app());
    const cycle = async () => {
      for (const name of ["Drawer plain", "Drawer indented"]) {
        await open(page, name);
        await close(page);
        await expect(page.locator('[data-part="drawer-portal"]')).toHaveCount(0);
      }
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
