import { expect, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const email = (page: Page) => page.getByRole("textbox", { name: "Field email" });
const save = (page: Page) => page.getByRole("button", { name: "Save field" });
const error = (page: Page) => email(page).locator("xpath=..").locator('[data-part="field-error"]');

test.describe("style", () => {
  test("field: takes the tokens, and an invalid one is marked", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await expect(email(page)).toHaveCSS("border-top-width", "1px");
    await email(page).focus();
    await expect(email(page)).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    await save(page).click();
    await expect(email(page)).toHaveCSS("border-top-color", "rgb(185, 28, 28)");
    await expect(error(page)).toHaveCSS("color", "rgb(185, 28, 28)");
  });

  test("field: the app's own classes win", async ({ page }) => {
    await page.goto(app());
    await expect(page.getByRole("textbox", { name: "Field notes" })).toHaveCSS("border-top-left-radius", "0px");
    await expect(email(page)).toHaveCSS("border-top-left-radius", "8px");
  });

  test("field: fits a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    await save(page).click();
    const parts = page.getByRole("group", { name: "Field group" }).locator('[data-part^="field-"]');
    const edges = await parts.evaluateAll((all) => all.map((part) => part.getBoundingClientRect().right));
    expect(Math.max(...edges)).toBeLessThanOrEqual(320);
  });

  test("field: reduced motion turns the CSS transition off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await save(page).click();
    await expect(error(page)).toHaveCSS("transition-property", "none");
  });
});

test.describe("security", () => {
  test("field: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await save(page).click();
      await email(page).fill("ana@example.com");
      await page.getByRole("combobox", { name: "Field pick" }).press("Enter");
      await page.getByRole("option", { name: "Beta" }).click();
      await page.getByRole("combobox", { name: "Field find" }).press("ArrowDown");
      await page.getByRole("option", { name: "Alpha" }).click();
      await expect(email(page)).not.toHaveAttribute("aria-invalid");
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("field: 500 of them arrive and are checked quickly", async ({ page }) => {
    await page.goto(app());
    let start = Date.now();
    await page.getByRole("button", { name: "Field add many" }).click();
    await expect(page.getByRole("textbox", { name: "Field row 499" })).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    start = Date.now();
    await page.getByRole("button", { name: "Field check many" }).click();
    await expect(page.getByRole("textbox", { name: "Field row 0" })).toBeFocused();
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("field: an error that comes and goes adds no nodes", async ({ page }) => {
    await page.goto(app());
    await save(page).click();
    const cycle = async () => {
      await email(page).fill("ana@example.com");
      await expect(error(page)).toHaveCount(0);
      await email(page).fill("");
      await expect(error(page)).toHaveCount(1);
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
