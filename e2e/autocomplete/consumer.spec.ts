import { expect, type Page, test } from "@playwright/test";
import { app, insideNarrowScreen, nodeCount, violations } from "../shared";

const field = (page: Page, name: string) => page.getByRole("combobox", { name, exact: true });

// the first arrow opens, the second highlights the first suggestion
const open = async (page: Page, name: string) => {
  await field(page, name).press("ArrowDown");
  await expect(page.getByRole("listbox")).toBeVisible();
};

test.describe("style", () => {
  test("autocomplete: takes the tokens, and an invalid one is marked", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await open(page, "Autocomplete typed");
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("listbox").getByRole("option")).toHaveCSS("background-color", "rgb(1, 2, 3)");
    await page.keyboard.press("Escape");
    await expect(page.locator('[data-part="autocomplete-input-group"]').first()).toHaveCSS("border-top-width", "1px");
    await page.getByRole("button", { name: "Save autocomplete" }).click();
    await expect(field(page, "Autocomplete needed")).toHaveCSS("border-top-color", "rgb(185, 28, 28)");
  });

  test("autocomplete: with nothing to suggest there is no empty box", async ({ page }) => {
    await page.goto(app());
    await field(page, "Autocomplete typed").pressSequentially("zz");
    await expect(page.locator('[data-part="autocomplete-popup"][data-open]')).toHaveCSS("visibility", "hidden");
    await field(page, "Autocomplete typed").fill("al");
    await expect(page.locator('[data-part="autocomplete-popup"][data-open]')).toHaveCSS("visibility", "visible");
  });

  test("autocomplete: a wide popup stays inside a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    await open(page, "Autocomplete broad");
    await insideNarrowScreen(page, "autocomplete-popup");
  });

  test("autocomplete: reduced motion turns the CSS transition off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await open(page, "Autocomplete thousand");
    await expect(page.locator('[data-part="autocomplete-popup"][data-open]')).toHaveCSS("transition-property", "none");
  });
});

test.describe("security", () => {
  test("autocomplete: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      for (const name of ["Autocomplete typed", "Autocomplete thousand"]) {
        await open(page, name);
        await page.keyboard.press("ArrowDown");
        await page.keyboard.press("Enter");
        await expect(page.getByRole("listbox")).toBeHidden();
      }
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("autocomplete: 1000 suggestions open and narrow quickly", async ({ page }) => {
    await page.goto(app());
    let start = Date.now();
    await open(page, "Autocomplete thousand");
    expect(Date.now() - start).toBeLessThan(3000);
    start = Date.now();
    await field(page, "Autocomplete thousand").pressSequentially("Suggestion 999");
    await expect(page.getByRole("listbox").getByRole("option")).toHaveCount(1);
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("autocomplete: typing and closing again and again adds no nodes", async ({ page }) => {
    await page.goto(app());
    const input = field(page, "Autocomplete typed");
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
