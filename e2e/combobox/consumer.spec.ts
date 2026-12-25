import { expect, type Page, test } from "@playwright/test";
import { app, insideNarrowScreen, nodeCount, violations } from "../shared";

// an input opens with an arrow, which highlights the first option
const open = async (page: Page, name: string) => {
  await page.getByRole("combobox", { name }).press("ArrowDown");
  await expect(page.getByRole("listbox")).toBeVisible();
};

test.describe("style", () => {
  test("combobox: takes the tokens, and an invalid one is marked", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await open(page, "Combobox typed");
    await expect(page.getByRole("listbox").getByRole("option")).toHaveCSS("background-color", "rgb(1, 2, 3)");
    await page.keyboard.press("Escape");
    await expect(page.locator('[data-part="combobox-input-group"]').first()).toHaveCSS("border-top-width", "1px");
    await page.getByRole("button", { name: "Save combobox" }).click();
    await expect(page.getByRole("combobox", { name: "Combobox needed" })).toHaveCSS(
      "border-top-color",
      "rgb(185, 28, 28)",
    );
  });

  test("combobox: a wide popup stays inside a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    await open(page, "Combobox broad");
    await insideNarrowScreen(page, "combobox-popup");
  });

  test("combobox: reduced motion turns the CSS transition off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await open(page, "Combobox thousand");
    await expect(page.locator('[data-part="combobox-popup"][data-open]')).toHaveCSS("transition-property", "none");
  });
});

test.describe("security", () => {
  test("combobox: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      for (const name of ["Combobox typed", "Combobox thousand"]) {
        await open(page, name);
        await page.keyboard.press("Enter");
        await expect(page.getByRole("listbox")).toBeHidden();
      }
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("combobox: 1000 options open and narrow quickly", async ({ page }) => {
    await page.goto(app());
    let start = Date.now();
    await open(page, "Combobox thousand");
    expect(Date.now() - start).toBeLessThan(3000);
    start = Date.now();
    await page.getByRole("combobox", { name: "Combobox thousand" }).pressSequentially("999");
    await expect(page.getByRole("listbox").getByRole("option")).toHaveCount(1);
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("combobox: typing and closing again and again adds no nodes", async ({ page }) => {
    await page.goto(app());
    const input = page.getByRole("combobox", { name: "Combobox typed" });
    const cycle = async () => {
      await input.pressSequentially("al");
      await expect(page.getByRole("listbox").getByRole("option")).toHaveCount(1);
      await page.keyboard.press("Escape");
      await expect(page.getByRole("listbox")).toBeHidden();
      await input.fill("");
      await expect(page.getByRole("listbox")).toBeHidden();
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
