import { expect, type Page, test } from "@playwright/test";
import { app, insideNarrowScreen, nodeCount, violations } from "../shared";

const popup = (page: Page) => page.locator("[data-date-picker][data-open]");
// the name goes on with the date
const trigger = (page: Page, name: string) => page.getByRole("button", { name });
const labelled = (page: Page) => page.getByRole("button", { name: /^Picker labelled/ });
const day = (page: Page, date: string) => popup(page).getByRole("button", { name: new RegExp(`, ${date}\\b`) });
const open = async (page: Page, name: string) => {
  await trigger(page, name).press("Enter");
  await expect(popup(page)).toBeVisible();
};
const close = async (page: Page) => {
  await page.keyboard.press("Escape");
  await expect(popup(page)).toBeHidden();
};

test.describe("style", () => {
  test("date-picker: one stylesheet dresses the trigger, the popup and the month", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await expect(labelled(page)).toHaveCSS("border-top-width", "1px");
    await expect(page.locator('[data-part="date-picker-input"]').first()).toHaveCSS("width", "1px");
    await open(page, "Picker sprung");
    await expect(popup(page)).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(popup(page)).toHaveCSS("padding-top", "8px");
    await expect(day(page, "December 15, 2026")).toHaveCSS("background-color", "rgb(1, 2, 3)");
    // two months side by side: a popover's own width would have cut them
    await expect.poll(async () => (await popup(page).boundingBox())?.width ?? 0).toBeGreaterThan(500);
  });

  test("date-picker: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(labelled(page)).toHaveCSS("background-color", "rgb(28, 28, 31)");
  });

  test("date-picker: the app's classes win", async ({ page }) => {
    await page.goto(app());
    await expect(trigger(page, "Picker restyled")).toHaveCSS("border-top-left-radius", "0px");
    await open(page, "Picker restyled");
    await expect(popup(page)).toHaveCSS("padding-top", "40px");
  });

  test("date-picker: stays inside a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    await open(page, "Picker sprung");
    await insideNarrowScreen(page, "popover-popup");
    expect(await popup(page).evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
  });

  test("date-picker: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await open(page, "Picker restyled");
    await expect(popup(page)).toHaveCSS("transition-property", "none");
  });

  test("date-picker: opening it is not leaving the field, and leaving it is", async ({ page }) => {
    await page.goto(app());
    const error = page.getByText("Picker needs a day");
    await labelled(page).press("Enter");
    await expect(day(page, "December 15")).toBeFocused();
    await expect(error).toBeHidden();
    // choosing and letting go again leaves a changed, empty field
    await page.keyboard.press("Enter");
    await expect(labelled(page)).toBeFocused();
    await expect(labelled(page)).toHaveText("December 15, 2026");
    await page.keyboard.press("Tab");
    await expect(error).toBeHidden();
    await trigger(page, "Picker send").click();
    await expect(page.getByText("Picker sent 2026-12-15")).toBeVisible();
  });
});

test.describe("security", () => {
  test("date-picker: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      for (const name of ["Picker sprung", "Picker restyled"]) {
        await open(page, name);
        await close(page);
      }
      await trigger(page, "Picker send").click();
      await expect(page.getByText("Picker needs a day")).toBeVisible();
      await labelled(page).press("Enter");
      await day(page, "December 16").click();
      await trigger(page, "Picker send").click();
      await expect(page.getByText("Picker sent 2026-12-16")).toBeVisible();
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("date-picker: 200 of them arrive and answer quickly", async ({ page }) => {
    await page.goto(app());
    let start = Date.now();
    await trigger(page, "Picker crowd").click();
    await expect(trigger(page, "Picker no. 199")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    start = Date.now();
    await open(page, "Picker no. 100");
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("date-picker: opening and closing again and again adds no nodes", async ({ page }) => {
    await page.goto(app());
    const cycle = async () => {
      for (const name of ["Picker sprung", "Picker restyled"]) {
        await open(page, name);
        await close(page);
        await expect(page.locator('[data-part="popover-portal"]')).toHaveCount(0);
      }
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
