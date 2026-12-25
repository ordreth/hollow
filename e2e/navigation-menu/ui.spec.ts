import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const menus = "/__ui.html#/navigation-menu";

standStill();
pageChecks(menus);

// the header of the gallery is a navigation menu of its own, Base UI's: it has no data-part
const open = '[data-part="navigation-menu-popup"][data-open]';
const popups = (page: Page) => page.locator(open);
const menu = (page: Page, name: string) => page.getByRole("navigation", { name, exact: true });
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const link = (page: Page, name: string | RegExp) => page.getByRole("link", { name, exact: true });

// every panel of the page: the button that opens it, and something it says
const all: [name: string, words: string][] = [
  ["Harbour", "Berths"],
  ["Lessons", "Night sailing"],
  ["Seeds", "Vegetables"],
  ["Growing", "Saving your own"],
  ["Reading room", "Quiet desks"],
  ["Workshop", "Saturday repairs"],
  ["Collections", "Maps and charts"],
  ["Plots", "Plots this spring"],
  ["Meetings", "Meetings this spring"],
  ["Ferries", "Ferries fares"],
  ["Trains", "Trains today"],
  ["Tides", "High water"],
  ["Winds", "Tonight"],
];

for (const [name, words] of all) {
  test(`navigation menu, ${name}: opens by keyboard, is accessible, and Escape puts it away`, async ({ page }) => {
    await page.goto(menus);
    for (const colorScheme of schemes) {
      await page.emulateMedia({ colorScheme });
      await button(page, name).press("Enter");
      await expect(popups(page)).toContainText(words);
      await expect(button(page, name)).toHaveAttribute("aria-expanded", "true");
      // Base UI's focus guards are hidden and take the focus only to hand it on: axe cannot know that
      const axe = new AxeBuilder({ page }).include(open).exclude("[data-base-ui-focus-guard]");
      expect(await serious(axe)).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(popups(page)).toHaveCount(0);
      await expect(button(page, name)).toBeFocused();
      await button(page, name).blur();
    }
  });
}

test("navigation menu: the keys do what the gallery says", async ({ page }) => {
  await page.goto(menus);
  const [ferries, trains, lost] = [button(page, "Ferries"), button(page, "Trains"), link(page, "Lost property")];

  await ferries.press("Space");
  await expect(popups(page)).toContainText("Ferries today");
  await page.keyboard.press("Space");
  await expect(popups(page)).toHaveCount(0);

  await page.keyboard.press("ArrowDown");
  await expect(popups(page)).toContainText("Ferries today");
  await expect(ferries).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(link(page, "Ferries today")).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(trains).toBeFocused();

  // along the list the arrows open nothing, and stop at the ends
  await page.keyboard.press("Escape");
  await expect(popups(page)).toHaveCount(0);
  await page.keyboard.press("ArrowRight");
  await expect(lost).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(lost).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await expect(ferries).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(ferries).toBeFocused();

  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Escape");
  await expect(popups(page)).toHaveCount(0);
  await expect(ferries).toBeFocused();

  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(popups(page)).toHaveCount(0);
});

test("navigation menu: down the side the arrows turn, and a disabled button answers nothing", async ({ page }) => {
  await page.goto(menus);
  const [reading, workshop] = [button(page, "Reading room"), button(page, "Workshop")];
  await reading.focus();
  await page.keyboard.press("ArrowDown");
  await expect(workshop).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(popups(page)).toContainText("Borrow a tool");
  const [panel, trigger] = [await popups(page).boundingBox(), await workshop.boundingBox()];
  expect(panel?.x).toBeGreaterThan((trigger?.x ?? 0) + (trigger?.width ?? 0) - 1);
  await page.keyboard.press("Escape");

  const attic = button(page, "Attic, being repaired");
  await expect(attic).toBeDisabled();
  await attic.press("Enter");
  await attic.click({ force: true });
  await expect(popups(page)).toHaveCount(0);
});

test("navigation menu: a submenu closes one level at a time", async ({ page }) => {
  await page.goto(menus);
  await button(page, "Collections").press("Enter");
  await button(page, "Maps and charts").press("Enter");
  await expect(popups(page)).toHaveCount(2);
  await expect(link(page, "Coastlines")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(popups(page)).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(popups(page)).toHaveCount(0);
});

test("navigation menu: a pointer rests to open it and one popup serves both buttons", async ({ page, hasTouch }) => {
  test.skip(!!hasTouch, "there is no pointer to rest on a phone");
  await page.goto(menus);
  await button(page, "Seeds").hover();
  await expect(popups(page)).toContainText("Vegetables");
  await button(page, "Growing").hover();
  await expect(popups(page)).toContainText("Poor soil");
  await expect(popups(page)).toHaveCount(1);
  await link(page, "Poor soil").hover();
  await expect(popups(page)).toBeVisible();
  await page.mouse.move(5, 5);
  await expect(popups(page)).toHaveCount(0);

  await button(page, "Seeds").click();
  await link(page, /^Herbs/).click();
  await expect(popups(page)).toHaveCount(0);
});

test.describe("touch", () => {
  test.use({ hasTouch: true });

  test("navigation menu: a tap opens it, and another, or one outside, closes it", async ({ page }) => {
    await page.goto(menus);
    const seeds = button(page, "Seeds");
    await seeds.tap();
    await expect(popups(page)).toContainText("Vegetables");
    await seeds.tap();
    await expect(popups(page)).toHaveCount(0);
    await seeds.tap();
    await expect(popups(page)).toBeVisible();
    await page.locator("#examples h2").tap();
    await expect(popups(page)).toHaveCount(0);
  });
});

test("navigation menu: the current page is marked, and controlled it says why", async ({ page }) => {
  await page.goto(menus);
  await expect(link(page, "Opening hours")).toHaveAttribute("aria-current", "page");
  const why = menu(page, "Allotments").locator("..").locator("output");
  await expect(why).toHaveText("Closed: not yet asked");
  await button(page, "Plots").press("Enter");
  await expect(why).toHaveText("Plots: trigger-press");
  await page.keyboard.press("Escape");
  await expect(why).toHaveText("Closed: escape-key");
});
