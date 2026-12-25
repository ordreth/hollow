import { expect, type Page, test } from "@playwright/test";
import { app, insideNarrowScreen, nodeCount, violations } from "../shared";

const popup = (page: Page) => page.locator('[data-part="menubar-popup"][data-open]');
const item = (page: Page, name: string) => page.getByRole("menuitem", { name, exact: true });
// by text: an open menu hides the rest of the page from the accessibility tree
const word = (page: Page, name: string) => page.locator('[data-part="menubar-trigger"]').getByText(name);
const open = async (page: Page, name: string) => {
  await word(page, name).press("Enter");
  await expect(popup(page).first()).toBeVisible();
};
const close = async (page: Page) => {
  await page.keyboard.press("Escape");
  await expect(popup(page)).toHaveCount(0);
};

test.describe("style", () => {
  test("menubar: has its looks, takes the tokens, and lets the app's classes win", async ({ page }) => {
    await page.goto(app("&app=accent"));
    const root = page.getByRole("menubar", { name: "Menubar main" });
    await expect(root).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(root).toHaveCSS("border-top-width", "1px");
    await open(page, "Menubar plain");
    await expect(popup(page)).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(popup(page)).toHaveCSS("border-top-width", "1px");
    // the item the focus is on
    await expect(item(page, "Menubar item")).toHaveCSS("background-color", "rgb(1, 2, 3)");
    await expect(page.getByRole("menuitemcheckbox")).toHaveCSS("font-weight", "600");
    await close(page);
    await expect(word(page, "Menubar plain")).toHaveCSS("outline-color", "rgb(1, 2, 3)");

    await expect(word(page, "Menubar styled")).toHaveCSS("border-top-left-radius", "0px");
    await open(page, "Menubar styled");
    await expect(popup(page)).toHaveCSS("padding-top", "16px");
  });

  test("menubar: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(page.getByRole("menubar", { name: "Menubar main" })).toHaveCSS("background-color", "rgb(28, 28, 31)");
  });

  test("menubar: the submenu sign turns in a right-to-left page", async ({ page }) => {
    await page.goto(app());
    await page.evaluate(() => {
      document.documentElement.dir = "rtl";
    });
    await open(page, "Menubar plain");
    await expect(page.locator('[data-part="menubar-submenu-trigger"] > [data-part="menubar-icon"]')).toHaveCSS(
      "scale",
      "-1 1",
    );
  });

  test("menubar: long words wrap, and a submenu stays inside a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    await open(page, "Menubar plain");
    await insideNarrowScreen(page, "menubar-popup");
    await item(page, "Menubar more").press("ArrowRight");
    await expect(popup(page)).toHaveCount(2);
    for (const box of await Promise.all((await popup(page).all()).map((each) => each.boundingBox()))) {
      expect(box?.x).toBeGreaterThanOrEqual(0);
      expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(320);
    }
  });

  test("menubar: reduced motion turns the CSS transition off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await open(page, "Menubar plain");
    await expect(popup(page)).toHaveCSS("transition-property", "none");
  });
});

test.describe("security", () => {
  test("menubar: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await open(page, "Menubar plain");
      await item(page, "Menubar more").press("ArrowRight");
      await expect(popup(page)).toHaveCount(2);
      await page.keyboard.press("Escape");
      await page.keyboard.press("Escape");
      await expect(popup(page)).toHaveCount(0);
      await word(page, "Menubar styled").click();
      await expect(popup(page)).toBeVisible();
      await close(page);
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("menubar: one of 500 items opens and answers quickly", async ({ page }) => {
    await page.goto(app());
    await page.getByRole("button", { name: "Menubar crowd" }).click();
    const start = Date.now();
    await open(page, "Menubar long");
    await page.keyboard.press("End");
    await expect(item(page, "Menubar no. 499")).toBeFocused();
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("menubar: opening and closing again and again adds no nodes", async ({ page }) => {
    await page.goto(app());
    const cycle = async () => {
      for (const name of ["Menubar plain", "Menubar styled"]) {
        await open(page, name);
        await close(page);
      }
    };
    await cycle();
    await expect(page.locator('[data-part="menubar-positioner"]')).toHaveCount(0);
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
