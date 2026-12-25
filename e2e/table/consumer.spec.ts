import { expect, type Locator, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const table = (page: Page, name: string) => page.getByRole("table", { name, exact: true });
const wide = (page: Page) => page.getByRole("region", { name: "Table wide", exact: true });
const rank = (page: Page) => page.getByRole("button", { name: "Table rank", exact: true });
const cells = (root: Locator) => root.locator('[data-part="table-cell"]');
const chosen = (page: Page) => table(page, "Table plain").locator("[data-selected] > th");
const boxOf = async (locator: Locator) => {
  const found = await locator.boundingBox();
  if (!found) throw new Error("nothing to measure");
  return found;
};

test.describe("style", () => {
  test("table: has its looks and takes the tokens", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await expect(cells(table(page, "Table plain")).first()).toHaveCSS("padding-left", "12px");
    await expect(wide(page)).toHaveCSS("border-top-width", "1px");
    await wide(page).focus();
    await expect(wide(page)).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    // the selected row is tinted with the accent, the others are not
    const others = table(page, "Table plain").locator('tbody tr:not([data-selected]) > [data-part="table-cell"]');
    const plain = await others.first().evaluate((el) => getComputedStyle(el).backgroundColor);
    await expect(chosen(page)).not.toHaveCSS("background-color", plain);
    const tint = await chosen(page).evaluate((el) => getComputedStyle(el).backgroundColor);
    await chosen(page).hover();
    await expect(chosen(page)).toHaveCSS("background-color", tint);
  });

  test("table: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(table(page, "Table plain")).toHaveCSS("background-color", "rgb(28, 28, 31)");
  });

  test("table: the app's classes win", async ({ page }) => {
    await page.goto(app());
    await expect(cells(table(page, "Table restyled"))).toHaveCSS("padding-left", "0px");
  });

  test("table: what is too wide scrolls inside, and the screen does not", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    const region = wide(page);
    expect(await region.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeGreaterThan(0);
    const frame = await boxOf(region);
    expect(frame.x + frame.width).toBeLessThanOrEqual(320);
    await region.press("ArrowRight");
    await expect.poll(() => region.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  });

  test("table: the head stays, and what takes the focus is not under it", async ({ page }) => {
    await page.goto(app());
    const region = wide(page);
    const head = region.getByRole("columnheader", { name: "Table pick" });
    await region.evaluate((el) => el.scrollTo({ top: el.scrollHeight }));
    expect((await boxOf(head)).y - (await boxOf(region)).y).toBeLessThan(2);
    // the first box is far above by now: the focus brings it back, clear of the head
    const first = page.getByRole("checkbox", { name: "Table tick 1", exact: true });
    await first.focus();
    await expect
      .poll(async () => (await boxOf(first)).y - ((await boxOf(head)).y + (await boxOf(head)).height))
      .toBeGreaterThanOrEqual(0);
  });

  test("table: a column of numbers ends where the text does, right to left too", async ({ page }) => {
    await page.goto(app());
    const mirrored = table(page, "Table mirrored");
    await expect(cells(mirrored)).toHaveCSS("text-align", "end");
    await expect(cells(mirrored)).toHaveCSS("font-variant-numeric", "tabular-nums");
    const name = await boxOf(mirrored.getByRole("rowheader"));
    expect(name.x).toBeGreaterThan((await boxOf(cells(mirrored))).x);
  });

  test("table: the sign of the order shows which way", async ({ page }) => {
    await page.goto(app());
    const sign = rank(page).locator('[data-part="table-sort-indicator"]');
    const chevrons = () =>
      sign.evaluate((el) => ["::before", "::after"].map((side) => getComputedStyle(el, side).opacity));
    await expect.poll(chevrons).toEqual(["1", "0"]);
    await rank(page).click();
    await expect.poll(chevrons).toEqual(["0", "1"]);
    const unsorted = page.getByRole("button", { name: "Table unsorted" }).locator("svg");
    await expect(unsorted).toHaveCSS("opacity", "0.45");
  });

  test("table: a selected row stays marked with forced colors", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto(app());
    await expect(table(page, "Table plain").locator("[data-selected]")).toHaveCSS("outline-style", "solid");
  });

  test("table: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    const unsorted = page.getByRole("button", { name: "Table unsorted" }).locator("svg");
    await expect(unsorted).toHaveCSS("transition-property", "none");
  });
});

test.describe("security", () => {
  test("table: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await rank(page).click();
      await expect(table(page, "Table plain").locator("tbody th")).toHaveText(["3", "2", "1"]);
      await wide(page).press("End");
      await expect.poll(() => wide(page).evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("table: a thousand rows arrive quickly, and leave nothing behind", async ({ page }) => {
    await page.goto(app());
    const toggle = page.getByRole("button", { name: "Table thousand" });
    const before = await nodeCount(page);
    const start = Date.now();
    await toggle.press("Enter");
    await expect(page.getByText("Table line 999")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    await toggle.press("Enter");
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
