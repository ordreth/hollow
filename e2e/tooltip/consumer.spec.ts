import { expect, type Page, test } from "@playwright/test";
import { app, insideNarrowScreen, nodeCount, violations } from "../shared";

const popup = (page: Page) => page.locator('[data-part="tooltip-popup"][data-open]');
const trigger = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
// focus shows it without a delay
const open = async (page: Page, name: string) => {
  await trigger(page, name).focus();
  await expect(popup(page)).toBeVisible();
};

test.describe("style", () => {
  test("tooltip: has its looks, takes the tokens, and lets the app's classes win", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await open(page, "Tooltip plain");
    // --ui-text behind --ui-surface
    await expect(popup(page)).toHaveCSS("background-color", "rgb(24, 24, 27)");
    await expect(popup(page)).toHaveCSS("color", "rgb(255, 255, 255)");
    await expect(popup(page).locator('[data-part="tooltip-arrow"]')).toHaveCSS("width", "8px");
    await expect(trigger(page, "Tooltip plain")).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    await expect(trigger(page, "Tooltip plain")).toHaveCSS("border-top-width", "1px");

    await open(page, "Tooltip styled");
    await expect(popup(page)).toHaveCSS("padding-top", "16px");
    await expect(trigger(page, "Tooltip styled")).toHaveCSS("border-top-left-radius", "0px");
  });

  test("tooltip: long words wrap and stay inside a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    await open(page, "Tooltip broad");
    await insideNarrowScreen(page, "tooltip-popup");
    await trigger(page, "Tooltip broad").blur();
    // one word with nowhere to break: Base UI measures it unwrapped
    await open(page, "Tooltip word");
    await insideNarrowScreen(page, "tooltip-popup");
    await trigger(page, "Tooltip word").blur();
    await open(page, "Tooltip second");
    await insideNarrowScreen(page, "tooltip-popup");
    // and from there to the unbroken word, inside a Viewport
    await trigger(page, "Tooltip second").blur();
    await open(page, "Tooltip third");
    await insideNarrowScreen(page, "tooltip-popup");
    const words = page.locator('[data-part="tooltip-viewport"] > [data-current]');
    expect(await words.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(0);
    expect((await words.boundingBox())?.width).toBeLessThanOrEqual(288);
  });

  test("tooltip: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    // hover, not focus: a focus is instant whatever the preference
    await trigger(page, "Tooltip first").hover();
    await expect(popup(page)).toBeVisible();
    await expect(popup(page)).toHaveCSS("transition-property", "none");
    await expect(page.locator('[data-part="tooltip-positioner"]')).toHaveCSS("transition-property", "none");
  });

  test("tooltip: inside a dialog it lies above, and Escape closes it first", async ({ page }) => {
    await page.goto(app());
    // opened by keyboard, the dialog focuses its first control, and a focused trigger shows its tooltip
    await trigger(page, "Tooltip window").press("Enter");
    await expect(popup(page)).toHaveText("Tooltip inside");
    const box = await popup(page).boundingBox();
    const onTop = await page.evaluate(
      ([x = 0, y = 0]) => document.elementFromPoint(x, y)?.closest("[data-part]")?.getAttribute("data-part"),
      [(box?.x ?? 0) + 4, (box?.y ?? 0) + 4],
    );
    expect(onTop).toBe("tooltip-popup");
    await page.keyboard.press("Escape");
    await expect(popup(page)).toBeHidden();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
  });
});

test.describe("security", () => {
  test("tooltip: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      for (const name of ["Tooltip spring", "Tooltip plain", "Tooltip first", "Tooltip second"]) {
        await open(page, name);
        await page.keyboard.press("Escape");
        await expect(popup(page)).toBeHidden();
      }
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("tooltip: 500 of them arrive and answer quickly", async ({ page }) => {
    await page.goto(app());
    let start = Date.now();
    // by keyboard: after a click, a focus made by script opens no tooltip
    await trigger(page, "Tooltip crowd").press("Enter");
    await expect(trigger(page, "Tooltip no. 499")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    start = Date.now();
    await open(page, "Tooltip no. 250");
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("tooltip: opening and closing again and again adds no nodes", async ({ page }) => {
    await page.goto(app());
    const cycle = async () => {
      for (const name of ["Tooltip spring", "Tooltip first", "Tooltip second"]) {
        await open(page, name);
        await page.keyboard.press("Escape");
        await expect(popup(page)).toBeHidden();
      }
    };
    await cycle();
    await expect(page.locator('[data-part="tooltip-positioner"]')).toHaveCount(0);
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
