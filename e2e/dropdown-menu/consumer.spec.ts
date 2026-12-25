import { expect, type Page, test } from "@playwright/test";
import { app, insideNarrowScreen, nodeCount, violations } from "../shared";

const popup = (page: Page) => page.locator('[data-part="dropdown-menu-popup"][data-open]');
const item = (page: Page, name: string) => page.getByRole("menuitem", { name, exact: true });
const open = async (page: Page, name: string) => {
  await page.getByRole("button", { name, exact: true }).press("Enter");
  await expect(popup(page).first()).toBeVisible();
};
const close = async (page: Page) => {
  await page.keyboard.press("Escape");
  await expect(popup(page)).toHaveCount(0);
};

test.describe("style", () => {
  test("dropdown-menu: has its looks, takes the tokens, and lets the app's classes win", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await open(page, "DropdownMenu plain");
    await expect(popup(page)).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(popup(page)).toHaveCSS("border-top-width", "1px");
    // the item the focus is on
    await expect(item(page, "DropdownMenu item")).toHaveCSS("background-color", "rgb(1, 2, 3)");
    await expect(page.getByRole("menuitemcheckbox")).toHaveCSS("font-weight", "600");
    await close(page);

    const styled = page.getByRole("button", { name: "DropdownMenu styled" });
    await expect(styled).toHaveCSS("border-top-left-radius", "0px");
    await open(page, "DropdownMenu styled");
    await expect(popup(page)).toHaveCSS("padding-top", "16px");
  });

  test("dropdown-menu: the submenu sign turns in a right-to-left page", async ({ page }) => {
    await page.goto(app());
    await page.evaluate(() => {
      document.documentElement.dir = "rtl";
    });
    await open(page, "DropdownMenu plain");
    await expect(
      page.locator('[data-part="dropdown-menu-submenu-trigger"] > [data-part="dropdown-menu-icon"]'),
    ).toHaveCSS("scale", "-1 1");
  });

  test("dropdown-menu: long words wrap, and a submenu stays inside a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    await open(page, "DropdownMenu plain");
    await insideNarrowScreen(page, "dropdown-menu-popup");
    await item(page, "DropdownMenu more").press("ArrowRight");
    await expect(popup(page)).toHaveCount(2);
    for (const box of await Promise.all((await popup(page).all()).map((each) => each.boundingBox()))) {
      expect(box?.x).toBeGreaterThanOrEqual(0);
      expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(320);
    }
  });

  test("dropdown-menu: reduced motion turns the CSS transition off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await open(page, "DropdownMenu plain");
    await expect(popup(page)).toHaveCSS("transition-property", "none");
  });
});

test.describe("security", () => {
  test("dropdown-menu: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await open(page, "DropdownMenu plain");
      await item(page, "DropdownMenu more").press("ArrowRight");
      await expect(popup(page)).toHaveCount(2);
      await page.keyboard.press("Escape");
      await page.keyboard.press("Escape");
      await expect(popup(page)).toHaveCount(0);
      await open(page, "DropdownMenu styled");
      await close(page);
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("dropdown-menu: one of 500 items opens and answers quickly", async ({ page }) => {
    await page.goto(app());
    await page.getByRole("button", { name: "DropdownMenu crowd" }).click();
    const start = Date.now();
    await open(page, "DropdownMenu long");
    await page.keyboard.press("End");
    await expect(item(page, "DropdownMenu no. 499")).toBeFocused();
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("dropdown-menu: opening and closing again and again adds no nodes", async ({ page }) => {
    await page.goto(app());
    const cycle = async () => {
      for (const name of ["DropdownMenu plain", "DropdownMenu styled"]) {
        await open(page, name);
        await close(page);
      }
    };
    await cycle();
    await expect(page.locator('[data-part="dropdown-menu-positioner"]')).toHaveCount(0);
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
