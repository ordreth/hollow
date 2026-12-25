import { expect, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const nav = (page: Page, name: string) => page.getByRole("navigation", { name, exact: true });
const control = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const link = (page: Page, name: string) => page.getByRole("link", { name, exact: true });

test.describe("style", () => {
  test("pagination: has its looks, takes the tokens, and lets the app's classes win", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await expect(link(page, "Pagination 2")).toHaveCSS("background-color", "rgb(1, 2, 3)");
    await expect(link(page, "Pagination 1")).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(link(page, "Pagination 1")).toHaveCSS("text-decoration-line", "none");
    await expect(link(page, "Pagination 1")).toHaveCSS("height", "36px");
    await expect(control(page, "Pagination back")).toHaveCSS("opacity", "0.5");
    await expect(control(page, "Pagination styled")).toHaveCSS("border-top-left-radius", "0px");
    await control(page, "Pagination styled").focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    await expect(control(page, "Pagination styled")).toHaveCSS("outline-color", "rgb(1, 2, 3)");
  });

  test("pagination: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(link(page, "Pagination 1")).toHaveCSS("color", "rgb(244, 244, 245)");
    await expect(link(page, "Pagination 2")).toHaveCSS("background-color", "rgb(142, 159, 255)");
  });

  test("pagination: forced colours still show the current page", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto(app());
    const paint = (name: string) => link(page, name).evaluate((each) => getComputedStyle(each).backgroundColor);
    expect(await paint("Pagination 2")).not.toBe(await paint("Pagination 1"));
  });

  // the app's own build must not rewrite :dir() into something that misses a dir attribute
  test("pagination: the chevrons point the other way right to left", async ({ page }) => {
    await page.goto(app());
    const back = control(page, "Pagination mirrored back");
    await expect(back.locator('[data-part="pagination-leading"]')).toHaveCSS("scale", "-1 1");
    await expect(control(page, "Pagination mirrored on").locator('[data-part="pagination-icon"]')).toHaveCSS(
      "scale",
      "-1 1",
    );
    await expect(link(page, "Pagination previous").locator('[data-part="pagination-leading"]')).toHaveCSS(
      "scale",
      "none",
    );
  });

  test("pagination: wraps on a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    for (const name of ["Pagination main", "Pagination steps"]) {
      for (const box of await Promise.all(
        (await nav(page, name).locator("a, button").all()).map((each) => each.boundingBox()),
      )) {
        expect(box?.x).toBeGreaterThanOrEqual(0);
        expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(320);
      }
    }
    const first = await link(page, "Pagination previous").boundingBox();
    const last = await link(page, "Pagination next").boundingBox();
    expect(last?.y).toBeGreaterThan(first?.y ?? 0);
  });

  test("pagination: a link that runs out keeps the focus, and has nowhere to go", async ({ page }) => {
    await page.goto(app());
    const previous = link(page, "Pagination previous");
    await previous.focus();
    await page.keyboard.press("Enter");
    await expect(link(page, "Pagination 1")).toHaveAttribute("aria-current", "page");
    await expect(previous).toHaveAttribute("aria-disabled", "true");
    await expect(previous).not.toHaveAttribute("href");
    await expect(previous).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(link(page, "Pagination 1")).toBeFocused();
  });
});

test.describe("security", () => {
  test("pagination: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await link(page, "Pagination next").click();
      await expect(link(page, "Pagination 3")).toHaveAttribute("aria-current", "page");
      await control(page, "Pagination forth").click();
      await expect(control(page, "Pagination forth")).toHaveAttribute("aria-disabled", "true");
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("pagination: 500 links arrive quickly", async ({ page }) => {
    await page.goto(app());
    const start = Date.now();
    await control(page, "Pagination crowd").click();
    await link(page, "Pagination no. 500").focus();
    await expect(link(page, "Pagination no. 500")).toBeFocused();
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("pagination: turning pages back and forth adds no nodes", async ({ page }) => {
    await page.goto(app());
    const cycle = async () => {
      await link(page, "Pagination 9").click();
      await link(page, "Pagination 1").click();
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
