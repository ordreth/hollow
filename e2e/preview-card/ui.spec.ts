import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const cards = "/__ui.html#/preview-card";

standStill();
pageChecks(cards);

// the anatomy draws a card of its own, outside a positioner
const open = '[data-part="preview-card-positioner"] [data-part="preview-card-popup"][data-open]';
const card = (page: Page) => page.locator(open);
const link = (page: Page, name: string) => page.getByRole("link", { name, exact: true });

// every card of the page: the name of its link, and something it says
const all: [name: string, words: string][] = [
  ["Tonight's tides", "High water 21:40"],
  ["The chart", "Depths and buoys"],
  ["Choosing one of many", "opens from its button"],
  ["Choosing by typing", "narrows its own list"],
  ["Naming a button", "A few words for the eyes."],
  ["dialog holds its focus", "A window over the page"],
  ["setting the tide by hand", "A value, or a range of two"],
  ["Answers at once", "delay 0 ms"],
  ["Waits as usual", "delay 600 ms"],
  ["Lingers to be read", "closeDelay 1200 ms"],
  ["the harbour notices", "Short notices"],
  ["the folded pages", "Sections that open"],
  ["the light switch", "On or off"],
];

for (const [name, words] of all) {
  test(`preview card, ${name}: shows on focus, is accessible, and Escape puts it away`, async ({ page }) => {
    await page.goto(cards);
    for (const colorScheme of schemes) {
      await page.emulateMedia({ colorScheme });
      await link(page, name).focus();
      await expect(card(page)).toContainText(words);
      expect(await serious(new AxeBuilder({ page }).include(open))).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(card(page)).toBeHidden();
      await expect(link(page, name)).toBeFocused();
      await link(page, name).blur();
    }
  });
}

test("preview card: the keys do what the gallery says", async ({ page }) => {
  await page.goto(cards);
  const [pages, light] = [link(page, "the folded pages"), link(page, "the light switch")];

  await pages.focus();
  // not at once: whoever tabs through is not stopping
  await expect(card(page)).toHaveCount(0);
  await expect(card(page)).toContainText("Sections that open");
  await page.keyboard.press("Tab");
  await expect(light).toBeFocused();
  await expect(card(page)).toContainText("On or off");
  await page.keyboard.press("Shift+Tab");
  await expect(card(page)).toContainText("Sections that open");

  await page.keyboard.press("Escape");
  await expect(card(page)).toBeHidden();
  await expect(pages).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(card(page)).toContainText("On or off");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#\/switch$/);
  await expect(card(page)).toHaveCount(0);
});

test("preview card: a pointer rests to open it, may move onto it, and leaving closes it", async ({
  page,
  hasTouch,
}) => {
  test.skip(!!hasTouch, "there is no pointer to rest on a phone");
  await page.goto(cards);
  const dialog = link(page, "dialog holds its focus");

  await dialog.hover();
  await expect(card(page)).toHaveCount(0);
  await expect(card(page)).toContainText("A window over the page");
  // WCAG 1.4.13: what hover shows can be hovered, and dismissed without moving
  await card(page).hover();
  await page.waitForTimeout(500);
  await expect(card(page)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(card(page)).toBeHidden();

  await page.mouse.move(0, 0);
  await dialog.hover();
  await expect(card(page)).toBeVisible();
  await page.mouse.move(0, 0);
  await expect(card(page)).toBeHidden();

  await dialog.hover();
  await expect(card(page)).toBeVisible();
  await page.mouse.click(2, 300);
  await expect(card(page)).toBeHidden();

  await dialog.click();
  await expect(page).toHaveURL(/#\/dialog$/);
});

test("preview card: one card travels between the links of a handle", async ({ page, hasTouch }) => {
  test.skip(!!hasTouch, "there is no pointer to rest on a phone");
  await page.goto(cards);
  await link(page, "Choosing one of many").hover();
  await expect(card(page)).toContainText("opens from its button");
  await card(page).evaluate((element) => element.setAttribute("data-first", ""));
  const next = link(page, "Naming a button");
  await next.hover();
  await expect(card(page)).toContainText("A few words for the eyes.");
  // the same element, moved
  await expect(card(page)).toHaveAttribute("data-first");
  await expect
    .poll(async () => {
      const [beside, under] = [await card(page).boundingBox(), await next.boundingBox()];
      return beside && under && Math.abs(beside.y + beside.height / 2 - under.y - under.height / 2);
    })
    .toBeLessThan(2);
});

test("preview card: delay and closeDelay set its pace", async ({ page, hasTouch }) => {
  test.skip(!!hasTouch, "there is no pointer to rest on a phone");
  await page.goto(cards);
  await link(page, "Answers at once").hover();
  await expect(card(page)).toContainText("delay 0 ms", { timeout: 400 });
  await page.mouse.move(0, 0);
  await expect(card(page)).toBeHidden({ timeout: 400 });

  await link(page, "Lingers to be read").hover();
  await expect(card(page)).toContainText("closeDelay 1200 ms");
  await page.mouse.move(0, 0);
  await page.waitForTimeout(600);
  await expect(card(page)).toBeVisible();
  await expect(card(page)).toBeHidden();
});

test("preview card: a tap follows the link and shows nothing", async ({ page, hasTouch }) => {
  test.skip(!hasTouch, "needs a touch screen");
  await page.goto(cards);
  await link(page, "dialog holds its focus").tap();
  await expect(page).toHaveURL(/#\/dialog$/);
  // longer than the delay of a hover
  await page.waitForTimeout(900);
  await expect(page.locator('[data-part="preview-card-positioner"]')).toHaveCount(0);
});

test("preview card: controlled, it says why it opened and closed", async ({ page }) => {
  await page.goto(cards);
  const notices = link(page, "the harbour notices");
  const why = page.locator(".card-why");
  await notices.focus();
  await expect(why).toHaveText("Open: trigger-focus");
  await page.keyboard.press("Escape");
  await expect(why).toHaveText("Closed: escape-key");
  await expect(card(page)).toBeHidden();
});

test("preview card: the anatomy follows the specimen", async ({ page }) => {
  await page.goto(cards);
  const planes = page.locator(".sheet .aria");
  await expect(planes).toContainText("opens on hover and focus");
  await link(page, "Tonight's tides").focus();
  await expect(planes).toContainText("data-popup-open");
});

test("preview card: in the playground the card flips at an edge, and layers leave", async ({ page }) => {
  await page.goto(cards);
  const chart = link(page, "The chart");
  const grip = page.getByRole("button", { name: "Move the preview card (arrow keys)" });
  // each press glides from wherever the last one has got to, so it takes as many as it takes
  await expect(async () => {
    await grip.press("ArrowDown");
    await chart.focus();
    await expect(card(page)).toHaveAttribute("data-side", "top", { timeout: 1000 });
  }).toPass();
  await chart.blur();

  const code = page.getByRole("region", { name: "Code for the playground" });
  await expect(code).toContainText("preview-card.css");
  await page.getByRole("switch", { name: "Surface" }).uncheck();
  await page.getByRole("switch", { name: "Arrow" }).uncheck();
  await expect(code).not.toContainText("preview-card.css");
  await expect(code).not.toContainText("PreviewCard.Arrow");
  // the switches were clicked, and only a focus that came by keyboard opens a card
  await grip.focus();
  await page.keyboard.press("Tab");
  await expect(chart).toBeFocused();
  await expect(card(page)).toHaveAttribute("data-bare");
  await expect(card(page).locator('[data-part="preview-card-arrow"]')).toHaveCount(0);
});
