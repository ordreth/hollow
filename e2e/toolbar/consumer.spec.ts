import { expect, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const bar = (page: Page, name: string) => page.getByRole("toolbar", { name, exact: true });
const control = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const field = (page: Page, name: string) => page.getByRole("textbox", { name, exact: true });

test.describe("style", () => {
  test("toolbar: has its looks, takes the tokens, and lets the app's classes win", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await expect(bar(page, "Toolbar main")).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(bar(page, "Toolbar main")).toHaveCSS("border-top-width", "1px");
    await expect(control(page, "Toolbar plain")).toHaveCSS("border-top-color", "rgba(0, 0, 0, 0)");
    await expect(control(page, "Toolbar plain")).toHaveCSS("height", "36px");
    await expect(control(page, "Toolbar off")).toHaveCSS("opacity", "0.5");
    await control(page, "Toolbar plain").focus();
    await page.keyboard.press("ArrowRight");
    await expect(control(page, "Toolbar styled")).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    await expect(control(page, "Toolbar styled")).toHaveCSS("border-top-left-radius", "0px");
  });

  test("toolbar: what is put in it keeps its own look, a trigger takes the bar's", async ({ page }) => {
    await page.goto(app());
    const clear = "rgba(0, 0, 0, 0)";
    await expect(control(page, "Toolbar save")).not.toHaveCSS("border-top-color", clear);
    await expect(control(page, "Toolbar pin")).not.toHaveCSS("border-top-color", clear);
    for (const name of ["Toolbar insert", "Toolbar hinted"]) {
      await expect(control(page, name)).toHaveCSS("border-top-color", clear);
      await expect(control(page, name)).toHaveCSS("height", "36px");
    }
    // a group of toggles has no box of its own in here
    const group = page.getByRole("group", { name: "Toolbar side" });
    await expect(group).toHaveCSS("border-top-color", clear);
    await expect(control(page, "Toolbar left")).toHaveCSS("height", "36px");
    // the number field keeps its input, the bar's own is a box
    await expect(field(page, "Toolbar size")).toHaveCSS("border-top-width", "0px");
    await expect(field(page, "Toolbar find")).toHaveCSS("border-top-width", "1px");
  });

  test("toolbar: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(bar(page, "Toolbar main")).toHaveCSS("background-color", "rgb(28, 28, 31)");
  });

  test("toolbar: wraps on a narrow screen, and a vertical one stacks", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    for (const box of await Promise.all(
      (await bar(page, "Toolbar main").locator("button, input, a").all()).map((each) => each.boundingBox()),
    )) {
      expect(box?.x).toBeGreaterThanOrEqual(0);
      expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(320);
    }
    const top = await control(page, "Toolbar top").boundingBox();
    const bottom = await control(page, "Toolbar bottom").boundingBox();
    expect(bottom?.y).toBeGreaterThan(top?.y ?? 0);
    await expect(bar(page, "Toolbar upright").getByRole("separator")).toHaveCSS("height", "1px");
  });
});

test.describe("security", () => {
  test("toolbar: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await control(page, "Toolbar insert").click();
      await page.getByRole("menuitem", { name: "Toolbar picture" }).click();
      await control(page, "Toolbar hinted").focus();
      await page.keyboard.press("ArrowRight");
      await expect(field(page, "Toolbar find")).toBeFocused();
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("toolbar: one of 500 buttons arrives and answers quickly", async ({ page }) => {
    await page.goto(app());
    const start = Date.now();
    await page.getByRole("button", { name: "Toolbar crowd" }).click();
    await control(page, "Toolbar no. 0").focus();
    await page.keyboard.press("ArrowLeft");
    await expect(control(page, "Toolbar no. 499")).toBeFocused();
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("toolbar: opening and closing its menu again and again adds no nodes", async ({ page }) => {
    await page.goto(app());
    const cycle = async () => {
      await control(page, "Toolbar insert").press("Enter");
      await expect(page.getByRole("menu")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(page.locator('[data-part="dropdown-menu-positioner"]')).toHaveCount(0);
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
