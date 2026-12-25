import { expect, type Page, test } from "@playwright/test";
import { app, violations } from "../shared";

const line = (page: Page, name: string) => page.getByRole("separator", { name: `Separator ${name}`, exact: true });

test.describe("style", () => {
  test("separator: a line in the border token", async ({ page }) => {
    await page.goto(app());
    for (const name of ["lying", "ruled"]) {
      await expect(line(page, name)).toHaveCSS("width", "256px");
      await expect(line(page, name)).toHaveCSS("height", "1px");
      await expect(line(page, name)).toHaveCSS("border-top-color", "rgb(212, 212, 216)");
      await expect(line(page, name)).toHaveCSS("margin-top", "0px");
    }
    await line(page, "lying").evaluate((element) => element.style.setProperty("--ui-border", "rgb(1, 2, 3)"));
    await expect(line(page, "lying")).toHaveCSS("border-top-color", "rgb(1, 2, 3)");
  });

  test("separator: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(line(page, "lying")).toHaveCSS("border-top-color", "rgb(63, 63, 70)");
  });

  test("separator: upright, as tall as its row or a line of text", async ({ page }) => {
    await page.goto(app());
    await expect(line(page, "upright")).toHaveCSS("width", "1px");
    await expect(line(page, "upright")).toHaveCSS("height", "48px");
    await expect(line(page, "in text")).toHaveCSS("height", "20px");
  });

  test("separator: the app's classes win", async ({ page }) => {
    await page.goto(app());
    const restyled = line(page, "restyled");
    await expect(restyled).toHaveCSS("border-top-style", "dashed");
    await expect(restyled).toHaveCSS("margin-top", "8px");
  });

  test("separator: nothing is wider than a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    const box = await line(page, "lying").boundingBox();
    expect(box && box.x + box.width).toBeLessThanOrEqual(320);
  });

  test("separator: forced colours keep the line", async ({ page, browserName }) => {
    test.skip(browserName === "webkit", "WebKit has no forced colours");
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto(app());
    await expect(line(page, "lying")).toHaveCSS("border-top-width", "1px");
    await expect(line(page, "lying")).not.toHaveCSS("border-top-color", "rgb(212, 212, 216)");
  });
});

test.describe("security", () => {
  test("separator: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await expect(line(page, "lying")).toBeVisible();
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("separator: 500 of them arrive quickly", async ({ page }) => {
    await page.goto(app());
    const start = Date.now();
    await page.getByRole("button", { name: "Separator add many" }).click();
    await expect(line(page, "row 499")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
  });
});
