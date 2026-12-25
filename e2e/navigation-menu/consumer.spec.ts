import { expect, type Page, test } from "@playwright/test";
import { app, insideNarrowScreen, nodeCount, violations } from "../shared";

const popup = (page: Page) => page.locator('[data-part="navigation-menu-popup"][data-open]');
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const open = async (page: Page, name: string) => {
  await button(page, name).press("Enter");
  await expect(popup(page)).toBeVisible();
};
const close = async (page: Page) => {
  await page.keyboard.press("Escape");
  await expect(popup(page)).toHaveCount(0);
};

test.describe("style", () => {
  test("navigation menu: has its looks, takes the tokens, and lets the app's classes win", async ({ page }) => {
    await page.goto(app("&app=accent"));
    const list = page.getByRole("navigation", { name: "NavigationMenu plain" }).getByRole("list");
    await expect(list).toHaveCSS("display", "flex");
    await expect(list).toHaveCSS("list-style-type", "none");
    await expect(page.getByRole("link", { name: "NavigationMenu here" })).toHaveCSS("color", "rgb(1, 2, 3)");
    await open(page, "NavigationMenu first");
    await expect(popup(page)).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(popup(page)).toHaveCSS("color", "rgb(24, 24, 27)");
    await expect(page.locator('[data-part="navigation-menu-content"]')).toHaveCSS("padding-top", "8px");
    await expect(page.locator('[data-part="navigation-menu-arrow"]')).toHaveCSS("width", "10px");
    await expect(button(page, "NavigationMenu first")).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    await close(page);

    await expect(button(page, "NavigationMenu dressed")).toHaveCSS("border-radius", "0px");
    await expect(button(page, "NavigationMenu dressed")).toHaveCSS("padding-left", "32px");
    await open(page, "NavigationMenu dressed");
    await expect(page.locator('[data-part="navigation-menu-content"]')).toHaveCSS("padding-top", "32px");
  });

  test("navigation menu: long words wrap and stay inside a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    for (const name of ["NavigationMenu first", "NavigationMenu broad"]) {
      await open(page, name);
      await insideNarrowScreen(page, "navigation-menu-popup");
      expect(await popup(page).evaluate((element) => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(0);
      await close(page);
    }
  });

  test("navigation menu: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await open(page, "NavigationMenu first");
    for (const part of ["popup", "positioner", "content", "icon"]) {
      await expect(page.locator(`[data-part="navigation-menu-${part}"]`).first()).toHaveCSS(
        "transition-property",
        "none",
      );
    }
  });

  test("navigation menu: with the spring the popup is still a landmark", async ({ page }) => {
    await page.goto(app());
    await open(page, "NavigationMenu spring");
    await expect(popup(page)).toHaveAttribute("role", "navigation");
    await expect(popup(page)).toHaveAttribute("data-motion", "");
  });
});

test.describe("security", () => {
  test("navigation menu: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      for (const name of ["NavigationMenu first", "NavigationMenu second", "NavigationMenu spring"]) {
        await open(page, name);
        await close(page);
      }
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("navigation menu: a panel of 500 links arrives and answers quickly", async ({ page }) => {
    await page.goto(app());
    await button(page, "NavigationMenu crowd").click();
    let start = Date.now();
    await open(page, "NavigationMenu all of them");
    await expect(page.getByRole("link", { name: "NavigationMenu no. 499" })).toBeAttached();
    expect(Date.now() - start).toBeLessThan(3000);
    start = Date.now();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "NavigationMenu no. 0" })).toBeFocused();
    expect(Date.now() - start).toBeLessThan(1000);
  });

  test("navigation menu: opening and closing again and again adds no nodes", async ({ page }) => {
    await page.goto(app());
    const cycle = async () => {
      for (const name of ["NavigationMenu first", "NavigationMenu spring"]) {
        await open(page, name);
        await close(page);
      }
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
