import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";
import { menuKey } from "./menu-key";

const path = "/__ui.html#/context-menu";

standStill();
pageChecks(path);

// the anatomy draws a popup of its own, outside a positioner
const open = '[data-part="context-menu-positioner"] [data-part="context-menu-popup"][data-open]';
const popup = (page: Page) => page.locator(open);
// by attribute and not by role: an open menu is modal, and hides the areas from the accessibility tree
const area = (page: Page, name: string) => page.locator(`[data-part="context-menu-trigger"][aria-label="${name}"]`);
const packet = (page: Page, name: string) => page.locator(".packet").filter({ hasText: name });
const item = (page: Page, name: string) => page.getByRole("menuitem", { name, exact: true });
const checkbox = (page: Page, name: string) => page.getByRole("menuitemcheckbox", { name, exact: true });
const radio = (page: Page, name: string) => page.getByRole("menuitemradio", { name, exact: true });
const ask = (target: Locator) => target.click({ button: "right" });

// every menu of the page: the area that has it, and one thing it holds
const all: [name: string, holds: string][] = [
  ["Specimen bed", "Mulch"],
  ["Window box", "Water it"],
  ["Potting bench", "Compost"],
  ["Garden bed", "Stepping path"],
  ["Seedling", "Thin out"],
  ["Tool shed", "Dibber"],
  ["Allotment", "Net the fruit"],
];

for (const [name, holds] of all) {
  test(`context-menu, ${name}: opens by keyboard, is accessible, and Escape gives the focus back`, async ({ page }) => {
    await page.goto(path);
    for (const colorScheme of schemes) {
      await page.emulateMedia({ colorScheme });
      await menuKey(area(page, name));
      await expect(popup(page)).toContainText(holds);
      await expect(popup(page)).toBeFocused();
      await expect(popup(page)).toHaveAccessibleName(/./);
      await expect(area(page, name)).toHaveAttribute("data-popup-open");
      expect(await serious(new AxeBuilder({ page }).include(open))).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(popup(page)).toHaveCount(0);
      await expect(area(page, name)).toBeFocused();
    }
  });
}

test("context-menu: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const allotment = area(page, "Allotment");
  const [first, second] = [item(page, "Dig over"), item(page, "Net the fruit")];
  const [cloches, harvest] = [checkbox(page, "Cloches on"), item(page, "Harvest")];

  // the menu key, and the chord for keyboards without one
  for (const key of ["ContextMenu", "Shift+F10"]) {
    await menuKey(allotment, key);
    await expect(popup(page)).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(first).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(allotment).toBeFocused();
  }
  // the keys that open a button's menu do not open this one
  for (const key of ["Enter", "Space", "ArrowDown"]) await allotment.press(key);
  await expect(popup(page)).toHaveCount(0);

  await menuKey(allotment);
  await page.keyboard.press("ArrowUp");
  await expect(harvest).toBeFocused();
  // round from either end
  await page.keyboard.press("ArrowDown");
  await expect(first).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(harvest).toBeFocused();
  await page.keyboard.press("Home");
  await expect(first).toBeFocused();
  await page.keyboard.press("End");
  await expect(harvest).toBeFocused();
  await page.keyboard.press("n");
  await expect(second).toBeFocused();

  await page.keyboard.press("ArrowDown");
  // a Space this soon after a letter is taken as part of the word being typed
  await page.waitForTimeout(1000);
  for (const [key, checked] of [
    ["Enter", "true"],
    ["Space", "false"],
  ] as const) {
    await page.keyboard.press(key);
    await expect(cloches).toHaveAttribute("aria-checked", checked);
    await expect(cloches).toBeFocused();
  }

  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowRight");
  await expect(item(page, "Beans")).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(popup(page)).toHaveCount(1);
  await expect(harvest).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(item(page, "Beans")).toBeFocused();
  // only the submenu
  await page.keyboard.press("Escape");
  await expect(popup(page)).toHaveCount(1);
  await expect(harvest).toBeFocused();

  await page.keyboard.press("Home");
  await page.keyboard.press("Enter");
  await expect(popup(page)).toHaveCount(0);
  await expect(allotment).toBeFocused();

  for (const key of ["Tab", "Shift+Tab"]) {
    await menuKey(allotment);
    await expect(popup(page)).toBeFocused();
    await page.keyboard.press(key);
    await expect(popup(page)).toHaveCount(0);
    await expect(allotment).toBeFocused();
  }
});

test("context-menu: a right click opens it at the pointer, and a press outside closes it", async ({ page }) => {
  await page.goto(path);
  const bench = area(page, "Potting bench");
  // in the middle of the screen, so that there is room for the menu and nothing has to move it
  await bench.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  const box = await bench.boundingBox();
  if (!box) throw new Error("no area");

  for (const [x, y] of [
    [40, 30],
    [250, 90],
  ] as const) {
    // the second one while the first is open, and clear of it: the menu moves there
    await page.mouse.click(box.x + x, box.y + y, { button: "right" });
    await expect
      .poll(async () => {
        const menu = await popup(page).boundingBox();
        return menu && Math.abs(menu.x - (box.x + x)) < 12 && Math.abs(menu.y - (box.y + y)) < 12;
      })
      .toBe(true);
    await expect(popup(page)).toHaveCount(1);
  }
  // the corner of the screen
  await page.mouse.click(5, 5);
  await expect(popup(page)).toHaveCount(0);

  await ask(bench);
  await item(page, "Water").click();
  await expect(popup(page)).toHaveCount(0);
  await expect(page.getByText("Water: done")).toBeVisible();
});

test.describe("touch", () => {
  test.use({ hasTouch: true });

  test("context-menu: a press held opens it, a short or a moving one does not", async ({ page }) => {
    await page.goto(path);
    const bench = area(page, "Potting bench");
    await bench.scrollIntoViewIfNeeded();
    const box = await bench.boundingBox();
    if (!box) throw new Error("no area");
    const finger = (x: number) => [{ identifier: 0, clientX: box.x + x, clientY: box.y + 30 }];
    const touch = (type: string, x: number) =>
      bench.dispatchEvent(type, { touches: type === "touchend" ? [] : finger(x), changedTouches: finger(x) });
    // longer than Base UI waits
    const hold = () => page.waitForTimeout(800);

    await touch("touchstart", 30);
    await touch("touchend", 30);
    await hold();
    await expect(popup(page)).toHaveCount(0);

    await touch("touchstart", 30);
    await touch("touchmove", 90);
    await hold();
    await expect(popup(page)).toHaveCount(0);
    await touch("touchend", 90);

    await touch("touchstart", 30);
    await expect(popup(page)).toBeVisible();
    await touch("touchend", 30);
    await expect(popup(page)).toBeVisible();
    await item(page, "Prune").tap();
    await expect(popup(page)).toHaveCount(0);
    await expect(page.getByText("Prune: done")).toBeVisible();
  });
});

test("context-menu: each row has its own menu, with a real link", async ({ page }) => {
  await page.goto(path);
  const rows = page.locator(".drawer-of-seeds li");
  await ask(packet(page, "Chard"));
  await expect(popup(page)).toHaveAccessibleName("Chard actions");
  await expect(item(page, "Read about it")).toHaveAttribute("href", "https://en.wikipedia.org/wiki/Chard");
  await item(page, "Sow first").click();
  await expect(rows).toHaveText(["Chard", "Borage", "Dill"]);
  for (const seed of ["Borage", "Dill"]) {
    await ask(packet(page, seed));
    await item(page, "Throw out").click();
    await expect(popup(page)).toHaveCount(0);
  }
  await expect(rows).toHaveText(["Chard"]);
  await menuKey(packet(page, "Chard"));
  await expect(item(page, "Throw out")).toHaveAttribute("aria-disabled", "true");
});

test("context-menu: checkbox and radio items change the bed and keep the menu open", async ({ page }) => {
  await page.goto(path);
  const bed = area(page, "Garden bed");
  await ask(bed);
  await expect(checkbox(page, "Stepping path")).toHaveAttribute("aria-checked", "false");
  await checkbox(page, "Stepping path").click();
  await expect(checkbox(page, "Stepping path")).toHaveAttribute("aria-checked", "true");
  await expect(bed.locator(".path")).toHaveCount(1);
  await checkbox(page, "Labels").click();
  await expect(bed.locator(".stake")).toHaveCount(0);
  await radio(page, "Autumn").click();
  await expect(radio(page, "Autumn")).toHaveAttribute("aria-checked", "true");
  await expect(radio(page, "Spring")).toHaveAttribute("aria-checked", "false");
  await expect(bed).toHaveAttribute("data-season", "Autumn");
  await expect(popup(page).getByRole("group", { name: "Season" })).toBeVisible();
});

test("context-menu: submenus nest, by press or by pointer at rest", async ({ page, hasTouch }) => {
  await page.goto(path);
  const reach = (target: Locator) => (hasTouch ? target.tap() : target.hover());
  await ask(area(page, "Seedling"));
  await reach(item(page, "Move to"));
  await reach(item(page, "Greenhouse"));
  await expect(popup(page)).toHaveCount(3);
  const shelf = item(page, "Top shelf");
  await (hasTouch ? shelf.tap() : shelf.click());
  await expect(popup(page)).toHaveCount(0);
  await expect(page.getByText("The seedling is on the top shelf")).toBeVisible();
});

test("context-menu: a long list scrolls, disabled items do nothing, a disabled menu is the browser's", async ({
  page,
}) => {
  await page.goto(path);
  await ask(area(page, "Tool shed"));
  await expect(item(page, "Riddle")).toHaveAttribute("aria-disabled", "true");
  await item(page, "Riddle").press("Enter");
  await expect(popup(page)).toBeVisible();
  await page.keyboard.press("End");
  await expect(item(page, "Watering can")).toBeInViewport();
  expect(await popup(page).evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
  await page.keyboard.press("Escape");
  await expect(popup(page)).toHaveCount(0);

  // nobody stops the event, so the browser shows its own menu
  await page.evaluate(() => {
    document.addEventListener("contextmenu", (event) => {
      document.body.dataset.native = String(!event.defaultPrevented);
    });
  });
  await ask(area(page, "Locked shed"));
  await expect(page.locator("body")).toHaveAttribute("data-native", "true");
  await expect(popup(page)).toHaveCount(0);
});

test("context-menu: the anatomy follows the specimen", async ({ page }) => {
  await page.goto(path);
  const planes = page.locator(".sheet .aria");
  await expect(planes).toContainText("not in the document");
  await menuKey(area(page, "Specimen bed"));
  await page.keyboard.press("ArrowDown");
  await expect(planes).toContainText("focus: Sow");
});

test("context-menu: in the playground the popup stays on screen at an edge, and layers leave", async ({ page }) => {
  await page.goto(path);
  const box = area(page, "Window box");
  // the area at the bottom edge of the screen
  await box.evaluate((element) => element.scrollIntoView({ block: "end", behavior: "instant" }));
  const at = await box.boundingBox();
  if (!at) throw new Error("no area");
  await page.mouse.click(at.x + at.width / 2, at.y + at.height - 10, { button: "right" });
  await expect(popup(page)).toBeInViewport({ ratio: 1 });
  await expect(page.getByText("open (trigger-press)")).toBeAttached();
  await page.keyboard.press("Escape");
  await expect(page.getByText("closed (escape-key)")).toBeVisible();

  const code = page.getByRole("region", { name: "Code for the playground" });
  await expect(code).toContainText("context-menu.css");
  await page.getByRole("switch", { name: "Surface" }).uncheck();
  await page.getByRole("switch", { name: "Icons" }).uncheck();
  await expect(code).not.toContainText("context-menu.css");
  await expect(code).not.toContainText("CheckIcon");
  await ask(box);
  await expect(popup(page)).toHaveAttribute("data-bare");
  await expect(popup(page).locator("svg")).toHaveCount(0);
  await page.keyboard.press("Escape");

  await page.getByRole("switch", { name: "Disabled" }).check();
  await ask(box);
  await expect(popup(page)).toHaveCount(0);
});
