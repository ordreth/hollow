import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/menubar";

standStill();
pageChecks(path);

// the anatomy draws a popup of its own, outside a positioner
const open = '[data-part="menubar-positioner"] [data-part="menubar-popup"][data-open]';
const popup = (page: Page) => page.locator(open);
// by attribute and not by role: an open menu is modal, and hides the rest of the page from the accessibility tree
const bar = (page: Page, name: string) => page.locator(`[data-part="menubar-root"][aria-label="${name}"]`);
const word = (page: Page, name: string) =>
  page.locator('button[data-part="menubar-trigger"]').filter({ hasText: new RegExp(`^${name}$`) });
const item = (page: Page, name: string) => page.getByRole("menuitem", { name, exact: true });
const checkbox = (page: Page, name: string) => page.getByRole("menuitemcheckbox", { name, exact: true });
const radio = (page: Page, name: string) => page.getByRole("menuitemradio", { name, exact: true });
const flag = (page: Page, name: string) => page.getByRole("switch", { name, exact: true });
const press = (target: Locator, hasTouch: boolean | undefined) => (hasTouch ? target.tap() : target.click());
// presses a key, and says where focus has to be then
const goes = async (page: Page, key: string, target: Locator) => {
  await page.keyboard.press(key);
  await expect(target, `${key} to ${target}`).toBeFocused();
};

// every menu of the page: the word that opens it, and one thing it holds
const all: [name: string, holds: string][] = [
  ["Clay", "Wedge"],
  ["Plank", "Saw to length"],
  ["Finish", "Oiled"],
  ["File", "New roll"],
  ["Lamps", "Spotlight"],
  ["Mood", "Time of day"],
  ["Catalogue", "Find a book"],
  ["Help", "About the reading room"],
  ["Letters", "Stamp"],
  ["Boats", "Cast off"],
  ["Bread", "Knead"],
];

for (const [name, holds] of all) {
  test(`menubar, ${name}: opens by keyboard, is accessible, and Escape gives the focus back`, async ({ page }) => {
    await page.goto(path);
    for (const colorScheme of schemes) {
      await page.emulateMedia({ colorScheme });
      await word(page, name).press("Enter");
      await expect(popup(page)).toContainText(holds);
      await expect(popup(page)).toHaveAccessibleName(name);
      await expect(word(page, name)).toHaveAttribute("aria-expanded", "true");
      expect(await serious(new AxeBuilder({ page }).include(open))).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(popup(page)).toHaveCount(0);
      await expect(word(page, name)).toBeFocused();
    }
  });
}

test("menubar: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const [bread, cakes, pies] = [word(page, "Bread"), word(page, "Cakes"), word(page, "Pies")];
  const [knead, prove, steam, flour] = [
    item(page, "Knead"),
    item(page, "Prove"),
    checkbox(page, "Steam on"),
    item(page, "Flour"),
  ];
  await bread.focus();

  // the bar
  await goes(page, "ArrowRight", cakes);
  await goes(page, "ArrowRight", pies);
  await goes(page, "ArrowRight", bread);
  await goes(page, "ArrowLeft", pies);
  await goes(page, "Home", bread);
  await goes(page, "End", pies);
  await goes(page, "Home", bread);
  // one stop for the Tab key, where it was left
  await goes(page, "ArrowRight", cakes);
  await page.keyboard.press("Tab");
  await expect(bar(page, "Bakery").locator(":focus")).toHaveCount(0);
  await goes(page, "Shift+Tab", cakes);
  await goes(page, "ArrowLeft", bread);

  for (const key of ["Enter", "Space", "ArrowDown"]) {
    await goes(page, key, knead);
    await goes(page, "Escape", bread);
    await expect(popup(page)).toHaveCount(0);
  }

  // in a menu
  await goes(page, "Enter", knead);
  await goes(page, "ArrowDown", prove);
  await goes(page, "End", flour);
  await goes(page, "ArrowDown", knead);
  await goes(page, "ArrowUp", flour);
  await goes(page, "Home", knead);
  await goes(page, "p", prove);

  // into a submenu and back
  await goes(page, "End", flour);
  await goes(page, "ArrowRight", item(page, "Rye"));
  await expect(popup(page)).toHaveCount(2);
  await goes(page, "ArrowDown", item(page, "Spelt"));
  await goes(page, "ArrowLeft", flour);
  await expect(popup(page)).toHaveCount(1);
  await goes(page, "ArrowUp", steam);
  await page.keyboard.press("Enter");
  await expect(steam).toHaveAttribute("aria-checked", "true");

  // to the next menu with this one open: its popup takes the focus, and the arrows go in from there
  await page.keyboard.press("ArrowRight");
  await expect(popup(page)).toContainText("Whisk");
  await expect(popup(page)).toBeFocused();
  await goes(page, "ArrowDown", item(page, "Whisk"));
  await page.keyboard.press("ArrowLeft");
  await expect(popup(page)).toContainText("Knead");

  // Tab closes it and leaves the bar
  await page.keyboard.press("Tab");
  await expect(popup(page)).toHaveCount(0);
  await expect(bar(page, "Bakery").locator(":focus")).toHaveCount(0);
});

test("menubar: a vertical one moves up and down, and opens beside its word", async ({ page }) => {
  await page.goto(path);
  const [letters, parcels, telegrams] = [word(page, "Letters"), word(page, "Parcels"), word(page, "Telegrams")];
  await expect(bar(page, "Post room")).toHaveAttribute("aria-orientation", "vertical");
  await letters.focus();
  await goes(page, "ArrowDown", parcels);
  await goes(page, "ArrowDown", telegrams);
  await goes(page, "ArrowDown", letters);
  await goes(page, "ArrowUp", telegrams);

  await goes(page, "ArrowRight", item(page, "Tap out"));
  await expect(popup(page)).toHaveAttribute("data-side", "inline-end");
  // back to the word, with the menu still open: the next arrow takes it along
  await goes(page, "ArrowLeft", telegrams);
  await expect(popup(page)).toContainText("Tap out");
  await page.keyboard.press("ArrowDown");
  await expect(popup(page)).toContainText("Stamp");
  await page.keyboard.press("Escape");
  await expect(popup(page)).toHaveCount(0);

  await parcels.press("Enter");
  await item(page, "Wrap").press("Enter");
  await expect(popup(page)).toHaveCount(0);
  await expect(bar(page, "Post room").locator("+ output")).toHaveText("Wrap");
});

test("menubar: once one is open the pointer or a tap moves along the bar", async ({ page, hasTouch }) => {
  await page.goto(path);
  const [file, edit, view] = [word(page, "File"), word(page, "Edit"), word(page, "View")];
  await press(file, hasTouch);
  await expect(popup(page)).toContainText("New roll");
  if (hasTouch) {
    // the page behind is out of reach, the bar is not
    await edit.tap();
  } else {
    await edit.hover();
  }
  await expect(popup(page)).toContainText("Crop");
  await expect(popup(page)).toHaveCount(1);
  await expect(edit).toHaveAttribute("data-popup-open");
  await expect(bar(page, "Darkroom")).toHaveAttribute("data-has-submenu-open");
  await press(item(page, "Crop"), hasTouch);
  await expect(popup(page)).toHaveCount(0);
  await expect(bar(page, "Darkroom").locator("+ output")).toHaveText("Crop");

  // closed, resting on a word opens nothing
  if (!hasTouch) {
    await view.hover();
    await page.waitForTimeout(400);
    await expect(popup(page)).toHaveCount(0);
  }
  await press(view, hasTouch);
  await expect(popup(page)).toContainText("Grain");
  // a press outside closes it
  if (hasTouch) await page.touchscreen.tap(5, 5);
  else await page.mouse.click(5, 5);
  await expect(popup(page)).toHaveCount(0);
});

test("menubar: checkbox and radio items draw, and the menu stays", async ({ page, hasTouch }) => {
  await page.goto(path);
  const set = page.locator(".menubar-stage-set");
  await press(word(page, "Lamps"), hasTouch);
  await expect(checkbox(page, "Spotlight")).toHaveAttribute("aria-checked", "true");
  await press(checkbox(page, "Footlights"), hasTouch);
  await expect(set.locator(".lamp")).toHaveCount(5);
  await press(checkbox(page, "Spotlight"), hasTouch);
  await expect(set.locator(".beam")).toHaveCount(0);
  await expect(popup(page)).toHaveCount(1);
  await page.keyboard.press("Escape");

  await press(word(page, "Mood"), hasTouch);
  await expect(radio(page, "Dusk")).toHaveAttribute("aria-checked", "true");
  await press(radio(page, "Dawn"), hasTouch);
  await expect(set).toHaveAttribute("data-mood", "Dawn");
  await expect(page.getByRole("group", { name: "Time of day" })).toBeVisible();
});

test("menubar: a submenu by press or rest, and links that are links", async ({ page, hasTouch }) => {
  await page.goto(path);
  await press(word(page, "Catalogue"), hasTouch);
  await (hasTouch ? item(page, "Shelves").tap() : item(page, "Shelves").hover());
  await expect(popup(page)).toHaveCount(2);
  await press(item(page, "Knots"), hasTouch);
  await expect(popup(page)).toHaveCount(0);

  await press(word(page, "Help"), hasTouch);
  await expect(item(page, "About the reading room")).toHaveAttribute("href", "#/menubar");
});

test("menubar: a disabled item, menu or bar does nothing", async ({ page }) => {
  await page.goto(path);
  const [boats, moorings] = [word(page, "Boats"), word(page, "Moorings")];
  await boats.focus();
  // the disabled menu is passed over
  await goes(page, "ArrowRight", moorings);
  await goes(page, "ArrowLeft", boats);
  for (const name of ["Tides", "Dredging", "Charts"]) await expect(word(page, name)).toBeDisabled();
  await page.keyboard.press("Enter");
  await expect(item(page, "Refuel")).toHaveAttribute("aria-disabled", "true");
  await item(page, "Refuel").press("Enter");
  await expect(popup(page)).toBeVisible();
});

test("menubar: in the playground it stands up, turns round, and layers leave", async ({ page, hasTouch }) => {
  await page.goto(path);
  const [plank, finish] = [word(page, "Plank"), word(page, "Finish")];
  const code = page.getByRole("region", { name: "Code for the playground" });

  await press(plank, hasTouch);
  await press(item(page, "Saw to length"), hasTouch);
  await expect(page.getByText("Saw to length, done")).toBeVisible();

  await press(flag(page, "Right to left"), hasTouch);
  await plank.focus();
  await goes(page, "ArrowLeft", finish);
  expect((await finish.boundingBox())?.x).toBeLessThan((await plank.boundingBox())?.x ?? 0);
  await plank.press("Enter");
  // a submenu opens the other way too
  await item(page, "Wood").press("ArrowLeft");
  await expect(item(page, "Ash")).toBeFocused();
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");
  await expect(popup(page)).toHaveCount(0);
  await press(flag(page, "Right to left"), hasTouch);

  await press(page.getByRole("combobox", { name: "Orientation" }), hasTouch);
  await press(page.getByRole("option", { name: "vertical" }), hasTouch);
  await expect(bar(page, "Workshop")).toHaveAttribute("aria-orientation", "vertical");
  await expect(code).toContainText('orientation="vertical"');

  await press(flag(page, "Surface"), hasTouch);
  await expect(code).not.toContainText("menubar.css");
  await expect(bar(page, "Workshop")).toHaveCSS("border-top-width", "0px");

  await press(flag(page, "Disabled"), hasTouch);
  await expect(plank).toBeDisabled();
});

test("menubar: the bars and their menus stay on a very narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto(path);
  await expect(page.locator("h1")).toBeVisible();
  for (const each of await page.getByRole("menubar").all()) {
    const box = await each.boundingBox();
    if (!box) continue;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(320);
  }
  await word(page, "Catalogue").press("Enter");
  await item(page, "Shelves").press("ArrowRight");
  await expect(popup(page)).toHaveCount(2);
  for (const box of await Promise.all((await popup(page).all()).map((each) => each.boundingBox()))) {
    expect(box?.x).toBeGreaterThanOrEqual(0);
    expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(320);
  }
});

test.describe("touch", () => {
  test.use({ hasTouch: true });

  test("menubar: taps open a menu, move to another and act", async ({ page }) => {
    await page.goto(path);
    await word(page, "Letters").tap();
    await expect(popup(page)).toContainText("Stamp");
    await word(page, "Parcels").tap();
    await expect(popup(page)).toContainText("Weigh");
    await expect(popup(page)).toHaveCount(1);
    await item(page, "Weigh").tap();
    await expect(popup(page)).toHaveCount(0);
    await expect(bar(page, "Post room").locator("+ output")).toHaveText("Weigh");
  });
});
