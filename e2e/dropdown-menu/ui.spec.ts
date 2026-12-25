import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/dropdown-menu";

standStill();
pageChecks(path);

// the anatomy draws a popup of its own, outside a positioner
const open = '[data-part="dropdown-menu-positioner"] [data-part="dropdown-menu-popup"][data-open]';
const popup = (page: Page) => page.locator(open);
const trigger = (page: Page, name: string) =>
  page.locator('[data-part="dropdown-menu-trigger"]:not([tabindex="-1"])').and(page.getByRole("button", { name }));
const item = (page: Page, name: string) => page.getByRole("menuitem", { name, exact: true });
const checkbox = (page: Page, name: string) => page.getByRole("menuitemcheckbox", { name, exact: true });
const radio = (page: Page, name: string) => page.getByRole("menuitemradio", { name, exact: true });

// every menu of the page: the name of its button, and one thing it holds
const all: [name: string, holds: string][] = [
  ["Log book", "Sound the horn"],
  ["Rigging", "Take a bearing"],
  ["Chart layers", "Sea"],
  ["Voyage", "Scuttle"],
  ["Send the chart", "By radio"],
  ["Actions for Low Water", "Hail"],
  ["Harbour office", "Go ashore"],
  ["Stores", "Lamp oil"],
  ["Helm", "Signals"],
];

for (const [name, holds] of all) {
  test(`dropdown-menu, ${name}: opens by keyboard, is accessible, and Escape gives the focus back`, async ({
    page,
  }) => {
    await page.goto(path);
    for (const colorScheme of schemes) {
      await page.emulateMedia({ colorScheme });
      await trigger(page, name).press("Enter");
      await expect(popup(page)).toContainText(holds);
      await expect(trigger(page, name)).toHaveAttribute("aria-expanded", "true");
      expect(await serious(new AxeBuilder({ page }).include(open))).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(popup(page)).toHaveCount(0);
      await expect(trigger(page, name)).toBeFocused();
    }
  });
}

test("dropdown-menu: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const helm = trigger(page, "Helm");
  const [first, second] = [item(page, "Come about"), item(page, "Drop anchor")];
  const [lights, signals] = [checkbox(page, "Running lights"), item(page, "Signals")];

  for (const key of ["Enter", "Space", "ArrowDown"]) {
    await helm.press(key);
    await expect(first).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(helm).toBeFocused();
  }
  await helm.press("ArrowUp");
  await expect(signals).toBeFocused();

  // round from either end
  await page.keyboard.press("ArrowDown");
  await expect(first).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(signals).toBeFocused();
  await page.keyboard.press("Home");
  await expect(first).toBeFocused();
  await page.keyboard.press("End");
  await expect(signals).toBeFocused();
  await page.keyboard.press("d");
  await expect(second).toBeFocused();

  await page.keyboard.press("End");
  await page.keyboard.press("ArrowUp");
  // a Space this soon after a letter is taken as part of the word being typed
  await page.waitForTimeout(1000);
  for (const [key, checked] of [
    ["Enter", "true"],
    ["Space", "false"],
  ] as const) {
    await page.keyboard.press(key);
    await expect(lights).toHaveAttribute("aria-checked", checked);
    await expect(lights).toBeFocused();
  }

  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowRight");
  await expect(item(page, "Mayday")).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(popup(page)).toHaveCount(1);
  await expect(signals).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(item(page, "Mayday")).toBeFocused();
  // only the submenu
  await page.keyboard.press("Escape");
  await expect(popup(page)).toHaveCount(1);
  await expect(signals).toBeFocused();

  await page.keyboard.press("Home");
  await page.keyboard.press("Enter");
  await expect(popup(page)).toHaveCount(0);
  await expect(helm).toBeFocused();

  await helm.press("Enter");
  await expect(first).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(popup(page)).toHaveCount(0);
  await expect(helm).not.toBeFocused();
});

test("dropdown-menu: a press opens it, an item closes it, and so does a press outside", async ({ page, hasTouch }) => {
  await page.goto(path);
  const voyage = trigger(page, "Voyage");
  const press = (target: ReturnType<Page["locator"]>) => (hasTouch ? target.tap() : target.click());

  await press(voyage);
  await press(item(page, "Duplicate"));
  await expect(popup(page)).toHaveCount(0);
  await expect(page.locator(".log output").filter({ hasText: "Duplicate" })).toHaveText("Duplicate: done");

  await press(voyage);
  await expect(popup(page)).toBeVisible();
  // the corner of the screen
  if (hasTouch) await page.touchscreen.tap(5, 5);
  else await page.mouse.click(5, 5);
  await expect(popup(page)).toHaveCount(0);
});

test("dropdown-menu: checkbox and radio items change the chart and keep the menu open", async ({ page, hasTouch }) => {
  await page.goto(path);
  const press = (target: ReturnType<Page["locator"]>) => (hasTouch ? target.tap() : target.click());
  const chart = page.locator(".chart");
  await press(trigger(page, "Chart layers"));
  await expect(checkbox(page, "Lighthouse")).toHaveAttribute("aria-checked", "false");
  await press(checkbox(page, "Lighthouse"));
  await expect(checkbox(page, "Lighthouse")).toHaveAttribute("aria-checked", "true");
  await expect(chart.locator(".lighthouse")).toHaveCount(1);
  await press(checkbox(page, "Soundings"));
  await expect(chart.locator(".soundings")).toHaveCount(0);
  await press(radio(page, "Storm"));
  await expect(radio(page, "Storm")).toHaveAttribute("aria-checked", "true");
  await expect(radio(page, "Swell")).toHaveAttribute("aria-checked", "false");
  await expect(chart).toHaveAttribute("data-sea", "Storm");
  await expect(popup(page).getByRole("group", { name: "Sea" })).toBeVisible();
});

test("dropdown-menu: submenus nest, by press or by pointer at rest", async ({ page, hasTouch }) => {
  await page.goto(path);
  const press = (target: ReturnType<Page["locator"]>) => (hasTouch ? target.tap() : target.hover());
  await trigger(page, "Send the chart").press("Enter");
  await press(item(page, "By radio"));
  await press(item(page, "Working channels"));
  await expect(popup(page)).toHaveCount(3);
  const channel = item(page, "Channel 72");
  await (hasTouch ? channel.tap() : channel.click());
  await expect(popup(page)).toHaveCount(0);
  await expect(page.getByText("Sent by channel 72")).toBeVisible();
});

test("dropdown-menu: one menu serves every row, and knows which", async ({ page }) => {
  await page.goto(path);
  const boats = page.locator(".moorings li span");
  await trigger(page, "Actions for Long Swell").press("Enter");
  await item(page, "Move to the front").press("Enter");
  await expect(boats).toHaveText(["Long Swell", "Low Water", "Grey Heron"]);
  await trigger(page, "Actions for Grey Heron").press("Enter");
  await item(page, "Hail").press("Enter");
  await expect(page.locator(".moorings output")).toHaveText("Ahoy, Grey Heron!");
});

test("dropdown-menu: links are links, and go", async ({ page }) => {
  await page.goto(path);
  await trigger(page, "Harbour office").press("Enter");
  const dialog = item(page, "Dialog");
  await expect(dialog).toHaveAttribute("href", "#/dialog");
  await dialog.press("Enter");
  await expect(page.locator("h1")).toHaveText("Dialog");
});

test("dropdown-menu: disabled ones do nothing, and a long list scrolls", async ({ page }) => {
  await page.goto(path);
  await expect(trigger(page, "At anchor")).toBeDisabled();
  await trigger(page, "Stores").press("Enter");
  await expect(item(page, "Lamp oil")).toHaveAttribute("aria-disabled", "true");
  await item(page, "Lamp oil").press("Enter");
  await expect(popup(page)).toBeVisible();
  await page.keyboard.press("End");
  await expect(item(page, "Oars")).toBeInViewport();
  expect(await popup(page).evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
});

test("dropdown-menu: the anatomy follows the specimen", async ({ page }) => {
  await page.goto(path);
  const planes = page.locator(".sheet .aria");
  await expect(planes).toContainText('aria-expanded="false"');
  await trigger(page, "Log book").press("Enter");
  await expect(planes).toContainText("focus: Sound the horn");
});

test("dropdown-menu: in the playground the popup flips at an edge, and layers leave", async ({ page }) => {
  await page.goto(path);
  const rigging = trigger(page, "Rigging");
  const grip = page.getByRole("button", { name: "Move the menu (arrow keys)" });
  // each press glides from wherever the last one has got to, so it takes as many as it takes
  await expect(async () => {
    await grip.press("ArrowDown");
    await rigging.press("Enter");
    const side = await popup(page).getAttribute("data-side");
    await page.keyboard.press("Escape");
    await expect(popup(page)).toHaveCount(0);
    expect(side).toBe("top");
  }).toPass();

  const code = page.getByRole("region", { name: "Code for the playground" });
  await expect(code).toContainText("dropdown-menu.css");
  await page.getByRole("switch", { name: "Surface" }).uncheck();
  await page.getByRole("switch", { name: "Icons" }).uncheck();
  await expect(code).not.toContainText("dropdown-menu.css");
  await expect(code).not.toContainText("CheckIcon");
  await rigging.press("Enter");
  await expect(popup(page)).toHaveAttribute("data-bare");
  await expect(popup(page).locator("svg")).toHaveCount(0);
  await page.keyboard.press("Escape");

  await page.getByRole("switch", { name: "Disabled" }).check();
  await expect(rigging).toBeDisabled();
});
