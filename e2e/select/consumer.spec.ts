import { expect, type Page, test } from "@playwright/test";
import { app, appWithoutProvider, insideNarrowScreen, nodeCount, violations } from "../shared";

// by keyboard: opened by a pointer, nothing is highlighted yet and Enter does nothing
const open = async (page: Page, name: string) => {
  await page.getByRole("combobox", { name }).press("Enter");
  await expect(page.getByRole("listbox")).toBeVisible();
};

const chooseInEach = async (page: Page) => {
  for (const name of ["Motion", "Long list"]) {
    await open(page, name);
    await page.keyboard.press("Enter");
    await expect(page.getByRole("listbox")).toBeHidden();
  }
};

test.describe("style", () => {
  test.use({ colorScheme: "dark" });

  test("select: an app that says nothing stays light on a dark system", async ({ page }) => {
    await page.goto(app());
    const trigger = page.getByRole("combobox", { name: "Motion" });
    await expect(trigger).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(trigger).toHaveCSS("border-top-width", "1px");
  });

  test("select: an app that asks follows the system", async ({ page }) => {
    await page.goto(app("&app=follow"));
    await expect(page.getByRole("combobox", { name: "Motion" })).toHaveCSS("background-color", "rgb(28, 28, 31)");
  });

  test("select: the app's own token wins", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await open(page, "Motion");
    await page.keyboard.press("End");
    await expect(page.getByRole("listbox").getByRole("option")).toHaveCSS("background-color", "rgb(1, 2, 3)");
  });

  test("select: an invalid field is marked", async ({ page }) => {
    await page.goto(app());
    await page.getByRole("button", { name: "Save select" }).click();
    await expect(page.getByRole("combobox", { name: "Required" })).toHaveCSS("border-top-color", "rgb(185, 28, 28)");
  });

  test("select: a wide popup stays inside a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    await open(page, "Wide");
    await insideNarrowScreen(page, "select-popup");
  });

  test("select: reduced motion turns the CSS transition off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await open(page, "Long list");
    await expect(page.locator('[data-part="select-popup"][data-open]')).toHaveCSS("transition-property", "none");
  });
});

test.describe("security", () => {
  test("select: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), () => chooseInEach(page));
    expect(found).toEqual({ outside: [], violation: null });
  });

  // if this starts to pass, the advice in the README to use CSPProvider can go
  test("select: without CSPProvider the policy refuses a style of Base UI", async ({ page }) => {
    const { violation } = await violations(page, appWithoutProvider, () => chooseInEach(page));
    expect(violation).toContain("style-src");
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("select: a list of 1000 options opens quickly", async ({ page }) => {
    await page.goto(app());
    const start = Date.now();
    await open(page, "Long list");
    // generous: it is to catch a change of order of magnitude, not a slow machine
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("select: opening again and again adds no nodes", async ({ page }) => {
    await page.goto(app());
    const cycle = async () => {
      await open(page, "Motion");
      await page.keyboard.press("Escape");
      await expect(page.getByRole("listbox")).toBeHidden();
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
