import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { combobox, listbox, option, pageChecks, schemes, serious, standStill } from "../shared";

const combo = "/__ui.html#/combobox";

standStill();
pageChecks(combo);

// every combobox on the page of Combobox whose input is in the page
const inputs = [
  "Specimen",
  "Shell",
  "Fruit",
  "Toppings",
  "Grocery",
  "Assignee",
  "Package",
  "City",
  "Time zone",
  "Filled",
  "Type here",
];
const popupOf = (page: Page) => page.locator('[data-part="combobox-popup"][data-open]');

for (const name of [...inputs, "Country"]) {
  test(`combobox, ${name}: opens by keyboard, is accessible open, and gives focus back`, async ({ page }) => {
    await page.goto(combo);
    for (const colorScheme of schemes) {
      await page.emulateMedia({ colorScheme });
      // Country is a button that holds its input in the popup
      await combobox(page, name).press(name === "Country" ? "Enter" : "ArrowDown");
      await expect(popupOf(page)).toBeVisible();
      expect(await serious(new AxeBuilder({ page }).include('[data-part="combobox-popup"][data-open]'))).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(popupOf(page)).toBeHidden();
      await expect(combobox(page, name)).toBeFocused();
    }
  });
}

test("combobox: the keys do what the gallery says", async ({ page }) => {
  await page.goto(combo);
  const input = combobox(page, "Type here");
  const chips = page.locator('.keyboard [data-part="combobox-chip"]');
  const highlighted = page.locator('[data-part="combobox-item"][data-highlighted]');

  await input.press("ArrowDown");
  await expect(highlighted).toHaveText("Abalone");
  await page.keyboard.press("Escape");
  await expect(listbox(page)).toBeHidden();
  await input.press("ArrowUp");
  await expect(highlighted).toHaveText("Whelk");
  await page.keyboard.press("Escape");

  await input.pressSequentially("co");
  await expect(page.getByRole("option")).toHaveText(["Conch", "Cowrie"]);
  await page.keyboard.press("ArrowDown");
  await expect(highlighted).toHaveText("Cowrie");
  await page.keyboard.press("Enter");
  await expect(chips).toHaveText(["Cowrie"]);
  await expect(input).toHaveValue("");

  // Enter takes a choice back too
  await input.press("ArrowDown");
  await expect(highlighted).toHaveText("Cowrie");
  await page.keyboard.press("Enter");
  await expect(chips).toHaveCount(0);
  await page.keyboard.press("Enter");
  await expect(chips).toHaveText(["Cowrie"]);
  await page.keyboard.press("Escape");
  await expect(listbox(page)).toBeHidden();
  await expect(chips).toHaveText(["Cowrie"]);

  await page.keyboard.press("ArrowLeft");
  await expect(chips).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(input).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("Delete");
  await expect(chips).toHaveCount(0);
  await expect(input).toBeFocused();

  await input.pressSequentially("whe");
  await page.keyboard.press("Enter");
  await expect(chips).toHaveText(["Whelk"]);
  await page.keyboard.press("Backspace");
  await expect(chips).toHaveCount(0);

  await input.pressSequentially("mur");
  await page.keyboard.press("Enter");
  await expect(listbox(page)).toBeHidden();
  await page.keyboard.press("Escape");
  await expect(chips).toHaveCount(0);
});

test("combobox: a pointer picks a value, several, and takes one back", async ({ page, hasTouch }) => {
  await page.goto(combo);
  const press = (target: Locator) => (hasTouch ? target.tap() : target.click());
  await press(combobox(page, "Fruit"));
  await press(option(page, "Banana"));
  await expect(combobox(page, "Fruit")).toHaveValue("Banana");
  await press(page.getByRole("button", { name: "Clear", exact: true }).last());
  await expect(combobox(page, "Fruit")).toHaveValue("");

  await press(combobox(page, "Toppings"));
  await press(option(page, "Olives"));
  await expect(listbox(page)).toBeVisible();
  await page.keyboard.press("Escape");
  await press(page.getByRole("button", { name: "Remove Basil" }));
  await expect(page.getByRole("button", { name: "Remove Basil" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Remove Olives" })).toBeVisible();

  await press(combobox(page, "Country"));
  await press(option(page, "Japan"));
  await expect(combobox(page, "Country")).toHaveText("Japan");
});

test("combobox: groups and a filter of its own narrow the list", async ({ page }) => {
  await page.goto(combo);
  await combobox(page, "Grocery").pressSequentially("car");
  await expect(page.getByRole("group")).toHaveCount(1);
  await expect(page.getByRole("group", { name: "Vegetables" }).getByRole("option")).toHaveText(["Carrot"]);
  await combobox(page, "Grocery").fill("zz");
  await expect(page.getByText("Not on any shelf.")).toBeVisible();
  await page.keyboard.press("Escape");

  // by team, with an accent left out
  await combobox(page, "Assignee").pressSequentially("platform");
  await expect(page.getByRole("option")).toHaveCount(2);
  await combobox(page, "Assignee").fill("bruno sa");
  await expect(page.getByRole("option")).toHaveCount(1);
});

test("combobox: results from a server arrive and are announced", async ({ page }) => {
  await page.goto(combo);
  await combobox(page, "Package").pressSequentially("vit");
  await expect(page.getByText("Searching…")).toBeVisible();
  await expect(page.getByRole("option")).toHaveText(["vite", "vitest"]);
  await expect(page.getByText("Searching…")).toBeHidden();
  await option(page, "vitest").click();
  await expect(combobox(page, "Package")).toHaveValue("vitest");
});

test("combobox: in a form it is required, then submits by name", async ({ page }) => {
  await page.goto(combo);
  await page.getByRole("button", { name: "Save city" }).click();
  await expect(page.getByText("Pick a city to continue.", { exact: true })).toBeVisible();
  await combobox(page, "City").click();
  await option(page, "Recife").click();
  await page.getByRole("button", { name: "Save city" }).click();
  await expect(page.getByText("Saved: Recife")).toBeVisible();
});

test("combobox: disabled and read-only keep their value", async ({ page }) => {
  await page.goto(combo);
  await expect(combobox(page, "Disabled")).toBeDisabled();
  await combobox(page, "Read only").press("ArrowDown");
  await expect(listbox(page)).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await page.keyboard.press("a");
  await expect(combobox(page, "Read only")).toHaveValue("Pear");
});

test("combobox: the anatomy follows the specimen", async ({ page }) => {
  await page.goto(combo);
  await combobox(page, "Specimen").fill("cow");
  await expect(page.locator('.sheet [data-part="combobox-item"]')).toHaveText(["Cowrie"]);
  await option(page, "Cowrie").click();
  await expect(page.locator('.sheet [data-part="combobox-item"][data-selected]')).toHaveText("Cowrie");
});

test("combobox: in the playground the popup flips at an edge, and layers leave", async ({ page }) => {
  await page.goto(combo);
  const grip = page.getByRole("button", { name: "Move the combobox (arrow keys)" });
  for (let step = 0; step < 10; step += 1) await grip.press("ArrowDown");
  await combobox(page, "Shell").press("ArrowDown");
  await expect(popupOf(page)).toHaveAttribute("data-side", "top");
  await page.keyboard.press("Escape");

  const code = page.getByRole("region", { name: "Code for the playground" });
  await expect(code).toContainText("combobox.css");
  await page.getByRole("switch", { name: "Surface" }).uncheck();
  await expect(code).not.toContainText("combobox.css");
  await page.getByRole("switch", { name: "Multiple" }).check();
  await combobox(page, "Shell").press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Remove Abalone" })).toBeVisible();
});
