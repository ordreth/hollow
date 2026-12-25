import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { combobox, listbox, option, pageChecks, schemes, serious, standStill } from "../shared";

const autocomplete = "/__ui.html#/autocomplete";

standStill();
pageChecks(autocomplete);

// every autocomplete on the page that can be opened
const inputs = [
  "Specimen",
  "Tree",
  "Tag",
  "Domain",
  "Search the guides",
  "Ingredient",
  "Role",
  "Empty",
  "Filled",
  "Read only",
  "Invalid",
  "Type here",
];
const popupOf = (page: Page) => page.locator('[data-part="autocomplete-popup"][data-open]');
const highlighted = (page: Page) => page.locator('[data-part="autocomplete-item"][data-highlighted]');

for (const name of inputs) {
  test(`autocomplete, ${name}: opens by keyboard, is accessible open, and keeps the focus`, async ({ page }) => {
    await page.goto(autocomplete);
    for (const colorScheme of schemes) {
      await page.emulateMedia({ colorScheme });
      await combobox(page, name).press("ArrowDown");
      await expect(popupOf(page)).toBeVisible();
      expect(await serious(new AxeBuilder({ page }).include('[data-part="autocomplete-popup"][data-open]'))).toEqual(
        [],
      );
      await page.keyboard.press("Escape");
      await expect(popupOf(page)).toBeHidden();
      await expect(combobox(page, name)).toBeFocused();
    }
  });
}

test("autocomplete: the keys do what the gallery says", async ({ page }) => {
  await page.goto(autocomplete);
  const input = combobox(page, "Type here");
  const planted = page.locator(".keyboard output");

  await input.press("ArrowDown");
  await expect(page.getByRole("option")).toHaveCount(10);
  await expect(highlighted(page)).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(listbox(page)).toBeHidden();
  await input.press("ArrowUp");
  await expect(listbox(page)).toBeVisible();
  await page.keyboard.press("Escape");

  // into the list, into the field, and back to the typed text at either end
  await input.pressSequentially("ce");
  await expect(page.getByRole("option")).toHaveText(["Cedar"]);
  await page.keyboard.press("ArrowDown");
  await expect(input).toHaveValue("Cedar");
  await page.keyboard.press("ArrowDown");
  await expect(input).toHaveValue("ce");
  await page.keyboard.press("ArrowUp");
  await expect(highlighted(page)).toHaveText("Cedar");
  await page.keyboard.press("Enter");
  await expect(listbox(page)).toBeHidden();
  await expect(input).toHaveValue("Cedar");
  await expect(planted).toHaveText("");

  await page.keyboard.press("Escape");
  await expect(input).toHaveValue("");

  // nothing highlighted: the text goes as it is
  await input.pressSequentially("al");
  await expect(listbox(page)).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(planted).toHaveText("Planted: al");
  await expect(listbox(page)).toBeHidden();

  await input.fill("la");
  await page.keyboard.press("ArrowDown");
  await expect(input).toHaveValue("Larch");
  await page.keyboard.press("Escape");
  await expect(input).toHaveValue("la");
  await expect(listbox(page)).toBeHidden();

  await input.fill("ju");
  await page.keyboard.press("ArrowDown");
  await expect(input).toHaveValue("Juniper");
  await page.keyboard.press("Tab");
  await expect(input).not.toBeFocused();
  await expect(input).toHaveValue("ju");
  await expect(listbox(page)).toBeHidden();
});

test("autocomplete: a pointer takes a suggestion, and clears it", async ({ page, hasTouch }) => {
  await page.goto(autocomplete);
  const press = (target: Locator) => (hasTouch ? target.tap() : target.click());
  const input = combobox(page, "Tag");
  await press(input);
  await press(option(page, "design"));
  await expect(input).toHaveValue("design");
  await expect(listbox(page)).toBeHidden();
  await press(page.getByRole("button", { name: "Clear the tag" }));
  await expect(input).toHaveValue("");

  await press(page.getByRole("button", { name: "Show the tags" }));
  await expect(page.getByRole("option")).toHaveCount(6);
});

test("autocomplete: a text that matches nothing stays, without an empty box", async ({ page }) => {
  await page.goto(autocomplete);
  const input = combobox(page, "Tag");
  await input.pressSequentially("novelty");
  await expect(page.getByRole("option")).toHaveCount(0);
  await expect(popupOf(page)).toBeHidden();
  await page.keyboard.press("Tab");
  await expect(input).toHaveValue("novelty");

  // with something to say, it is there
  await combobox(page, "Ingredient").pressSequentially("salt");
  await expect(page.getByText("Not on the shelves. It goes in as typed.")).toBeVisible();
});

test("autocomplete: groups leave with their last match", async ({ page }) => {
  await page.goto(autocomplete);
  await combobox(page, "Ingredient").pressSequentially("cum");
  await expect(page.getByRole("group")).toHaveCount(1);
  await expect(page.getByRole("group", { name: "Spices" }).getByRole("option")).toHaveText(["Cumin"]);
});

test("autocomplete: suggestions from a server arrive and are announced", async ({ page }) => {
  await page.goto(autocomplete);
  const input = combobox(page, "Dependency");
  await input.pressSequentially("vit");
  await expect(page.getByRole("status").filter({ hasText: "Searching…" })).toBeVisible();
  await expect(page.getByRole("option")).toHaveText(["vite", "vitest"]);
  await expect(page.getByText("Searching…")).toBeHidden();
  await option(page, "vitest").click();
  await expect(input).toHaveValue("vitest");
});

test("autocomplete: a search is sent by Enter, and by choosing a suggestion", async ({ page }) => {
  await page.goto(autocomplete);
  const input = combobox(page, "Search the guides");
  await input.pressSequentially("contrast");
  await page.keyboard.press("Enter");
  await expect(page.getByText("Searched for: contrast")).toBeVisible();
  await input.fill("");
  await page.keyboard.press("ArrowDown");
  await option(page, "reduced motion").click();
  await expect(page.getByText("Searched for: reduced motion")).toBeVisible();
});

test("autocomplete: in a form it is required, then submits what was typed", async ({ page }) => {
  await page.goto(autocomplete);
  await page.getByRole("button", { name: "Save role" }).click();
  await expect(page.getByText("Say what you do to continue.", { exact: true })).toBeVisible();
  await combobox(page, "Role").fill("Gardener");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Save role" }).click();
  await expect(page.getByText("Saved: Gardener")).toBeVisible();
});

test("autocomplete: disabled and read-only keep their text", async ({ page }) => {
  await page.goto(autocomplete);
  await expect(combobox(page, "Disabled")).toBeDisabled();
  await combobox(page, "Read only").press("ArrowDown");
  await expect(listbox(page)).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await page.keyboard.press("a");
  await expect(combobox(page, "Read only")).toHaveValue("Pear");
});

test("autocomplete: the anatomy follows the specimen", async ({ page }) => {
  await page.goto(autocomplete);
  await combobox(page, "Specimen").fill("jac");
  await expect(page.locator('.sheet [data-part="autocomplete-item"]')).toHaveText(["Jacaranda"]);
  await page.keyboard.press("ArrowDown");
  await expect(page.locator('.sheet [data-part="autocomplete-item"][data-highlighted]')).toHaveText("Jacaranda");
});

test("autocomplete: in the playground the popup flips at an edge, and layers leave", async ({ page }) => {
  await page.goto(autocomplete);
  const grip = page.getByRole("button", { name: "Move the autocomplete (arrow keys)" });
  for (let step = 0; step < 10; step += 1) await grip.press("ArrowDown");
  await combobox(page, "Tree").press("ArrowDown");
  await expect(popupOf(page)).toHaveAttribute("data-side", "top");
  await page.keyboard.press("Escape");

  const code = page.getByRole("region", { name: "Code for the playground" });
  await expect(code).toContainText("autocomplete.css");
  await page.getByRole("switch", { name: "Surface" }).uncheck();
  await expect(code).not.toContainText("autocomplete.css");
  await page.getByRole("switch", { name: "Completion" }).check();
  await expect(code).toContainText('mode="both"');
  await combobox(page, "Tree").pressSequentially("bao");
  await page.keyboard.press("ArrowDown");
  await expect(combobox(page, "Tree")).toHaveValue("Baobab");
});
