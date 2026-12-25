import { expect, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const viewport = '[data-part="toast-viewport"]';
const root = `${viewport} [data-part="toast-root"]`;
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const add = async (page: Page, name: string) => {
  await button(page, name).press("Enter");
  await expect(page.locator(root).first()).toBeVisible();
};
const clear = async (page: Page) => {
  await button(page, "Toast clear").press("Enter");
  await expect(page.locator(root)).toHaveCount(0);
};

test("toast: pressing one over a modal dialog leaves the dialog open", async ({ page }) => {
  await page.goto(app());
  await button(page, "Toast window").press("Enter");
  const window = page.getByRole("dialog", { name: "Toast window title" });
  await button(page, "Toast from the window").press("Enter");
  // by place, not by force: the press has to reach the toast through whatever the dialog lays over the page
  await page.locator(`${root} [data-part="toast-action"]`).click();
  await page.locator(`${root} [data-part="toast-title"]`).click();
  await expect(window).toBeVisible();
  await page.locator(`${root} [data-part="toast-close"]`).click();
  await expect(page.locator(root)).toHaveCount(0);
  await expect(window).toBeVisible();
});

test.describe("style", () => {
  test("toast: takes the tokens, in the corner", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await add(page, "Toast plain");
    await page.keyboard.press("F6");
    await expect(page.locator(viewport)).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.locator(root)).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    await expect(page.locator(root)).toHaveCSS("border-top-width", "1px");
    await expect(page.locator(root)).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(page.locator(viewport)).toHaveCSS("position", "fixed");
  });

  test("toast: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await add(page, "Toast plain");
    await expect(page.locator(root)).toHaveCSS("background-color", "rgb(28, 28, 31)");
  });

  test("toast: the app's classes win", async ({ page }) => {
    await page.goto(app());
    await add(page, "Toast restyled");
    await expect(page.locator(root)).toHaveCSS("padding-top", "40px");
  });

  test("toast: stays inside a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    await add(page, "Toast plain");
    await expect
      .poll(async () => {
        const box = await page.locator(root).boundingBox();
        return box !== null && box.x >= 0 && box.x + box.width <= 320 && box.y + box.height <= 640;
      })
      .toBe(true);
    // a word longer than the screen does not push the toast past it
    expect(await page.locator(root).evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
  });

  test("toast: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await add(page, "Toast plain");
    await expect(page.locator(root)).toHaveCSS("transition-property", "none");
    await expect(page.locator(`${root} [data-part="toast-content"]`)).toHaveCSS("transition-property", "none");
  });
});

test.describe("security", () => {
  test("toast: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      for (const name of ["Toast plain", "Toast urgent", "Toast hundred"]) await add(page, name);
      await clear(page);
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("toast: a hundred arrive quickly, and three show", async ({ page }) => {
    await page.goto(app());
    const start = Date.now();
    await button(page, "Toast hundred").press("Enter");
    await expect(page.locator(root)).toHaveCount(100);
    expect(Date.now() - start).toBeLessThan(3000);
    await expect(page.locator(`${root}:not([data-limited])`)).toHaveCount(3);
  });

  test("toast: adding and clearing again and again adds no nodes", async ({ page }) => {
    await page.goto(app());
    const cycle = async () => {
      await add(page, "Toast plain");
      await add(page, "Toast urgent");
      await clear(page);
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
