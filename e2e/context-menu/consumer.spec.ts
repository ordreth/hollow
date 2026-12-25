import { expect, type Page, test } from "@playwright/test";
import { app, insideNarrowScreen, nodeCount, violations } from "../shared";
import { menuKey } from "./menu-key";

const popup = (page: Page) => page.locator('[data-part="context-menu-popup"][data-open]');
const item = (page: Page, name: string) => page.getByRole("menuitem", { name, exact: true });
// by text: an open menu hides the areas from the accessibility tree
const area = (page: Page, name: string) => page.locator('[data-part="context-menu-trigger"]').getByText(name);
const open = async (page: Page, name: string) => {
  await menuKey(area(page, name));
  await expect(popup(page).first()).toBeFocused();
};
const close = async (page: Page) => {
  await page.keyboard.press("Escape");
  await expect(popup(page)).toHaveCount(0);
};

test.describe("style", () => {
  test("context-menu: has its looks, takes the tokens, and lets the app's classes win", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await open(page, "ContextMenu plain");
    await expect(popup(page)).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(popup(page)).toHaveCSS("border-top-width", "1px");
    await page.keyboard.press("ArrowDown");
    // the item the focus is on
    await expect(item(page, "ContextMenu item")).toHaveCSS("background-color", "rgb(1, 2, 3)");
    await expect(page.getByRole("menuitemcheckbox")).toHaveCSS("font-weight", "600");
    await close(page);
    await expect(area(page, "ContextMenu plain")).toHaveCSS("outline-color", "rgb(1, 2, 3)");

    await open(page, "ContextMenu styled");
    await expect(popup(page)).toHaveCSS("padding-top", "16px");
  });

  test("context-menu: the submenu sign turns in a right-to-left page", async ({ page }) => {
    await page.goto(app());
    await page.evaluate(() => {
      document.documentElement.dir = "rtl";
    });
    await open(page, "ContextMenu plain");
    await expect(
      page.locator('[data-part="context-menu-submenu-trigger"] > [data-part="context-menu-icon"]'),
    ).toHaveCSS("scale", "-1 1");
  });

  test("context-menu: long words wrap, and a submenu stays inside a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    await open(page, "ContextMenu plain");
    await insideNarrowScreen(page, "context-menu-popup");
    await item(page, "ContextMenu more").press("ArrowRight");
    await expect(popup(page)).toHaveCount(2);
    for (const box of await Promise.all((await popup(page).all()).map((each) => each.boundingBox()))) {
      expect(box?.x).toBeGreaterThanOrEqual(0);
      expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(320);
    }
  });

  test("context-menu: reduced motion turns the CSS transition off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await open(page, "ContextMenu plain");
    await expect(popup(page)).toHaveCSS("transition-property", "none");
  });
});

test.describe("security", () => {
  test("context-menu: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await open(page, "ContextMenu plain");
      await item(page, "ContextMenu more").press("ArrowRight");
      await expect(popup(page)).toHaveCount(2);
      await page.keyboard.press("Escape");
      await page.keyboard.press("Escape");
      await expect(popup(page)).toHaveCount(0);
      await area(page, "ContextMenu styled").click({ button: "right" });
      await expect(popup(page)).toBeVisible();
      await close(page);
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("context-menu: one of 500 items opens and answers quickly", async ({ page }) => {
    await page.goto(app());
    await page.getByRole("button", { name: "ContextMenu crowd" }).click();
    const start = Date.now();
    await open(page, "ContextMenu long");
    await page.keyboard.press("End");
    await expect(item(page, "ContextMenu no. 499")).toBeFocused();
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("context-menu: opening and closing again and again adds no nodes", async ({ page }) => {
    await page.goto(app());
    const cycle = async () => {
      for (const name of ["ContextMenu plain", "ContextMenu styled"]) {
        await open(page, name);
        await close(page);
      }
    };
    await cycle();
    await expect(page.locator('[data-part="context-menu-positioner"]')).toHaveCount(0);
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
