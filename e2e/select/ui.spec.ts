import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, test } from "@playwright/test";
import { combobox, listbox, option, pageChecks, schemes, serious, standStill } from "../shared";

const select = "/__ui.html#/select";

standStill();
pageChecks(select);

// every select on the page of Select
const selects = [
  "Specimen",
  "Shell",
  "Side",
  "Align",
  "Fruit",
  "Grocery",
  "Toppings",
  "Assignee",
  "Plan",
  "Time zone",
  "Filled",
  "Type here",
];

for (const name of selects) {
  test(`select, ${name}: opens by keyboard, is accessible open, and gives focus back`, async ({ page }) => {
    test.slow(name === "Time zone", "axe walks hundreds of options");
    await page.goto(select);
    for (const colorScheme of schemes) {
      await page.emulateMedia({ colorScheme });
      await combobox(page, name).press("Enter");
      await expect(listbox(page)).toBeVisible();
      expect(await serious(new AxeBuilder({ page }).include('[data-part="select-popup"][data-open]'))).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(listbox(page)).toBeHidden();
      await expect(combobox(page, name)).toBeFocused();
    }
  });
}

// the table of keys in the gallery is a promise: each row is tried here
test("select: the keys do what the gallery says", async ({ page }) => {
  await page.goto(select);
  const trigger = combobox(page, "Type here");
  for (const key of ["Enter", "Space", "ArrowDown", "ArrowUp"]) {
    await trigger.press(key);
    await expect(listbox(page)).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(listbox(page)).toBeHidden();
  }

  await page.keyboard.press("Enter");
  // the list is visible before it has taken the focus: a key pressed in between is lost
  await expect(option(page, "Nautilus")).toBeFocused();
  for (const [key, name] of [
    ["End", "Conch"],
    ["Home", "Nautilus"],
    ["ArrowDown", "Cowrie"],
    ["ArrowUp", "Nautilus"],
    ["s", "Scallop"],
  ] as const) {
    await page.keyboard.press(key);
    await expect(option(page, name)).toBeFocused();
  }
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveText("Scallop");
  await expect(trigger).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(option(page, "Scallop")).toBeFocused();
  await page.keyboard.press("Home");
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveText("Scallop");
});

test("select: a pointer picks a value, and several", async ({ page, hasTouch }) => {
  await page.goto(select);
  const press = (target: Locator) => (hasTouch ? target.tap() : target.click());
  await press(combobox(page, "Fruit"));
  await press(option(page, "Banana"));
  await expect(combobox(page, "Fruit")).toHaveText("Banana");

  await press(combobox(page, "Toppings"));
  await press(option(page, "Olives"));
  await expect(listbox(page)).toBeVisible();
  await expect(combobox(page, "Toppings")).toHaveText("Basil, Olives");
});

test("select: in a form it is required, then submits by name", async ({ page }) => {
  await page.goto(select);
  await page.getByRole("button", { name: "Save plan" }).click();
  await expect(page.getByText("Pick a plan to continue.", { exact: true })).toBeVisible();
  await combobox(page, "Plan").click();
  await option(page, "Team").click();
  await page.getByRole("button", { name: "Save plan" }).click();
  await expect(page.getByText("Saved: team")).toBeVisible();
});

test("select: disabled and read-only keep their value", async ({ page }) => {
  await page.goto(select);
  await expect(combobox(page, "Disabled")).toBeDisabled();
  // Base UI still opens a read-only list, to show the options
  await combobox(page, "Read only").press("Enter");
  await expect(option(page, "Pear")).toBeFocused();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(combobox(page, "Read only")).toHaveText("Pear");
});

test("select: the anatomy follows the specimen", async ({ page }) => {
  await page.goto(select);
  await combobox(page, "Specimen").click();
  await option(page, "Cowrie").click();
  await expect(page.locator('.sheet [data-part="select-item"][data-selected]')).toHaveText("Cowrie");
});

test("select: in the playground a layer leaves the code, and the popup flips at an edge", async ({ page }) => {
  await page.goto(select);
  const grip = page.getByRole("button", { name: "Move the select (arrow keys)" });
  for (let step = 0; step < 10; step += 1) await grip.press("ArrowDown");
  await combobox(page, "Shell").press("Enter");
  await expect(page.locator('[data-part="select-popup"][data-open]')).toHaveAttribute("data-side", "top");
  await page.keyboard.press("Escape");

  const code = page.getByRole("region", { name: "Code for the playground" });
  await expect(code).toContainText("select.css");
  await page.getByRole("switch", { name: "Surface" }).uncheck();
  await expect(code).not.toContainText("select.css");
  await expect(combobox(page, "Shell")).not.toHaveCSS("min-width", "192px");
});

test("select: a theme and a colour scheme reach the components", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto(select);
  await page.locator(".swatch", { hasText: "Coral" }).click();
  await combobox(page, "Fruit").press("Enter");
  await expect(option(page, "Apple")).toBeFocused();
  await expect(option(page, "Apple")).toHaveCSS("background-color", "rgb(180, 35, 98)");
  await page.keyboard.press("Escape");

  await page.getByRole("button", { name: "Dark", exact: true }).click();
  await expect(combobox(page, "Fruit")).toHaveCSS("background-color", "rgb(17, 17, 20)");
});
