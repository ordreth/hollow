import { expect, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const calendar = (page: Page, name: string) => page.locator(`#calendar-${name}`);
const day = (page: Page, name: string, date: string) =>
  calendar(page, name).getByRole("button", { name: new RegExp(`, ${date}\\b`) });

test.describe("style", () => {
  test("calendar: has its looks and takes the tokens", async ({ page }) => {
    await page.goto(app("&app=accent"));
    const chosen = day(page, "plain", "December 3");
    // by keyboard: after a press with the mouse, Firefox draws no focus ring on what a script focuses
    await chosen.press("Enter");
    await expect(chosen).toHaveCSS("background-color", "rgb(1, 2, 3)");
    await expect(chosen).toHaveCSS("height", "36px");
    // the focus ring, on the keyboard's day
    await chosen.press("ArrowRight");
    await expect(day(page, "plain", "December 4")).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    // today, with a line round it that is not the focus
    await expect(day(page, "plain", "December 15")).toHaveCSS("outline-width", "1px");
    await expect(calendar(page, "plain").locator('[data-part="calendar-previous"] svg')).toHaveCSS("width", "20px");
    // one band over the range
    const middle = calendar(page, "range").locator('[data-part="calendar-day"][data-range-middle]');
    await expect(middle).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(day(page, "range", "December 22")).toBeDisabled();
  });

  test("calendar: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(calendar(page, "plain")).toHaveCSS("color", "rgb(244, 244, 245)");
  });

  test("calendar: the app's classes win", async ({ page }) => {
    await page.goto(app());
    await expect(calendar(page, "restyled")).toHaveCSS("padding-top", "40px");
  });

  test("calendar: stays inside a narrow screen, two months one under the other", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    const box = await calendar(page, "pair").boundingBox();
    expect(box && box.x >= 0 && box.x + box.width <= 320).toBe(true);
    const [first, second] = await calendar(page, "pair").locator('[data-part="calendar-month"]').all();
    expect((await second?.boundingBox())?.y).toBeGreaterThan((await first?.boundingBox())?.y ?? Number.NaN);
    expect(await calendar(page, "pair").evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(0);
  });

  test("calendar: a month slides in and the old one is dropped, with reduced motion too", async ({ page }) => {
    for (const reducedMotion of ["no-preference", "reduce"] as const) {
      await page.emulateMedia({ reducedMotion });
      await page.goto(app());
      const here = calendar(page, "sliding");
      await here.getByRole("button", { name: "Calendar sliding month after" }).click();
      await expect(here.getByRole("grid", { name: "Calendar sliding 1/2027" })).toBeVisible();
      await expect(here.locator('[data-part="calendar-month"]')).toHaveCount(1);
      await expect(here.locator('[data-part="calendar-grid"]')).toHaveCount(1);
    }
  });
});

test.describe("security", () => {
  test("calendar: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await day(page, "plain", "December 3").click();
      await calendar(page, "sliding").getByRole("button", { name: "Calendar sliding month after" }).click();
      await expect(calendar(page, "sliding").locator('[data-part="calendar-month"]')).toHaveCount(1);
      await calendar(page, "pair").getByRole("combobox", { name: "Calendar pair year" }).first().selectOption("2030");
      // what the engine says aloud is not seen
      await expect(
        calendar(page, "pair").locator('[data-part="calendar-dropdowns"] [role="status"]').first(),
      ).toHaveCSS("width", "1px");
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("calendar: 30 of them arrive and answer quickly", async ({ page }) => {
    await page.goto(app());
    let start = Date.now();
    await page.getByRole("button", { name: "Calendar crowd" }).click();
    await expect(page.locator('[data-part="calendar-root"]').nth(34)).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    start = Date.now();
    await day(page, "plain", "December 3").click();
    await expect(calendar(page, "plain").getByRole("gridcell", { selected: true })).toHaveText("3");
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("calendar: turning months again and again adds no nodes", async ({ page }) => {
    await page.goto(app());
    const here = calendar(page, "sliding");
    const cycle = async () => {
      for (const way of ["after", "before"]) {
        await here.getByRole("button", { name: `Calendar sliding month ${way}` }).click();
        await expect(here.locator('[data-part="calendar-month"]')).toHaveCount(1);
      }
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
