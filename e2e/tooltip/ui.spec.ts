import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const tooltips = "/__ui.html#/tooltip";

standStill();
pageChecks(tooltips);

// the anatomy draws a popup of its own, outside a positioner
const open = '[data-part="tooltip-positioner"] [data-part="tooltip-popup"][data-open]';
const popup = (page: Page) => page.locator(open);
// a link too: render makes a trigger of any element
const trigger = (page: Page, name: string) =>
  page.locator('[data-part="tooltip-trigger"]:not([tabindex="-1"])').and(page.getByLabel(name, { exact: true }));

const why = "Publish: waits for the tests to pass";
// every tooltip of the page: the name of its trigger, and what it shows
const all: [name: string, words: string][] = [
  ["Listen to the shell", "Listen to the shell"],
  ["Make waves", "Make waves"],
  ["Shuffle the queue", "Shuffle the queue"],
  ["Previous: Low Water", "Previous: Low Water"],
  ["Play", "Play"],
  ["Next: The Long Swell at Night", "Next: The Long Swell at Night"],
  ["Mute", "Mute"],
  ["Bold", "Bold"],
  ["Italic", "Italic"],
  ["Underline", "Underline"],
  ["Search the docs", "Search the docs Ctrl K"],
  ["Save draft", "Save draft Ctrl S"],
  ["High water at 14:20, 2.4 m and rising", "2.4 m and rising"],
  ["Copy the import", "Copy the import"],
  ["Drop anchor: the boat stays put", "the boat stays put"],
  [why, why],
  ["Port", "Port"],
  ["Starboard", "Starboard"],
  ["Stern", "Stern"],
];

for (const [name, words] of all) {
  test(`tooltip, ${name}: shows on focus, is accessible, and Escape puts it away`, async ({ page }) => {
    await page.goto(tooltips);
    for (const colorScheme of schemes) {
      await page.emulateMedia({ colorScheme });
      await trigger(page, name).focus();
      await expect(popup(page)).toHaveText(words);
      expect(await serious(new AxeBuilder({ page }).include(open))).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(popup(page)).toBeHidden();
      await expect(trigger(page, name)).toBeFocused();
      await trigger(page, name).blur();
    }
  });
}

test("tooltip: the trigger carries the name, and the popup is only for the eyes", async ({ page }) => {
  await page.goto(tooltips);
  await trigger(page, "Bold").focus();
  await expect(popup(page)).toBeVisible();
  await expect(page.getByRole("tooltip")).toHaveCount(0);
  await expect(trigger(page, "Bold")).not.toHaveAttribute("aria-describedby");
  await expect(popup(page)).not.toHaveAttribute("role");
  await expect(trigger(page, "Search the docs")).toHaveAttribute("aria-keyshortcuts", "Control+K");
  await expect(page.getByRole("link", { name: "Search the docs" })).toBeVisible();
});

test("tooltip: the keys do what the gallery says", async ({ page }) => {
  await page.goto(tooltips);
  const [port, starboard] = [trigger(page, "Port"), trigger(page, "Starboard")];

  await port.focus();
  await expect(popup(page)).toHaveText("Port");
  await page.keyboard.press("Tab");
  await expect(starboard).toBeFocused();
  // at once: no delay for the keyboard
  await expect(popup(page)).toHaveText("Starboard", { timeout: 400 });
  await page.keyboard.press("Shift+Tab");
  await expect(popup(page)).toHaveText("Port");

  await page.keyboard.press("Escape");
  await expect(popup(page)).toBeHidden();
  await expect(port).toBeFocused();

  for (const key of ["Enter", "Space"]) {
    await page.keyboard.press("Tab");
    await expect(popup(page)).toHaveText("Starboard");
    await page.keyboard.press(key);
    await expect(popup(page)).toBeHidden();
    await expect(starboard).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(popup(page)).toHaveText("Port");
  }
});

test("tooltip: a pointer rests to open it, may move onto it, and a press closes it", async ({ page, hasTouch }) => {
  test.skip(!!hasTouch, "there is no pointer to rest on a phone");
  await page.goto(tooltips);
  const bold = trigger(page, "Bold");

  await bold.hover();
  await expect(popup(page)).toHaveCount(0);
  await expect(popup(page)).toHaveText("Bold");
  // WCAG 1.4.13: what hover shows can be hovered, and dismissed without moving
  await popup(page).hover();
  await expect(popup(page)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(popup(page)).toBeHidden();

  await page.mouse.move(0, 0);
  await bold.hover();
  await expect(popup(page)).toBeVisible();
  await page.mouse.move(0, 0);
  await expect(popup(page)).toBeHidden();

  await bold.hover();
  await expect(popup(page)).toBeVisible();
  await bold.click();
  await expect(popup(page)).toBeHidden();
});

test("tooltip: inside a Provider the neighbour answers at once", async ({ page, hasTouch }) => {
  test.skip(!!hasTouch, "there is no pointer to rest on a phone");
  await page.goto(tooltips);
  await trigger(page, "Bold").hover();
  await expect(popup(page)).toHaveText("Bold");
  await trigger(page, "Italic").hover();
  await expect(popup(page)).toHaveText("Italic", { timeout: 500 });
  await expect(popup(page)).toHaveAttribute("data-instant", "delay");
});

test("tooltip: one tooltip travels between the triggers of a handle", async ({ page, hasTouch }) => {
  test.skip(!!hasTouch, "there is no pointer to rest on a phone");
  await page.goto(tooltips);
  await trigger(page, "Play").hover();
  await expect(popup(page)).toHaveText("Play");
  await popup(page).evaluate((element) => element.setAttribute("data-first", ""));
  const next = trigger(page, "Next: The Long Swell at Night");
  await next.hover();
  await expect(popup(page)).toHaveText("Next: The Long Swell at Night");
  // the same element, moved
  await expect(popup(page)).toHaveAttribute("data-first");
  await expect
    .poll(async () => {
      const [over, under] = [await popup(page).boundingBox(), await next.boundingBox()];
      return over && under && Math.abs(over.x + over.width / 2 - under.x - under.width / 2);
    })
    .toBeLessThan(2);
});

test("tooltip: it can follow the pointer along a wide trigger", async ({ page, hasTouch }) => {
  test.skip(!!hasTouch, "there is no pointer to follow on a phone");
  await page.goto(tooltips);
  const tide = trigger(page, "High water at 14:20, 2.4 m and rising");
  const off = async (at: number) => {
    const [over, under] = [await popup(page).boundingBox(), await tide.boundingBox()];
    return over && under && Math.abs(over.x + over.width / 2 - under.x - under.width * at);
  };
  await tide.focus();
  await expect.poll(() => off(0.5)).toBeLessThan(2);
  await tide.blur();
  for (const at of [0.2, 0.8]) {
    const box = await tide.boundingBox();
    await tide.hover({ position: { x: (box?.width ?? 0) * at, y: 20 } });
    await expect.poll(() => off(at)).toBeLessThan(3);
  }
});

test("tooltip: a tap presses the button and shows nothing", async ({ page, hasTouch }) => {
  test.skip(!hasTouch, "needs a touch screen");
  await page.goto(tooltips);
  await trigger(page, "Copy the import").tap();
  await expect(page.locator(".copied output")).not.toBeEmpty();
  // longer than the delay of a hover
  await page.waitForTimeout(900);
  await expect(popup(page)).toHaveCount(0);
});

test("tooltip: it stays to say what a press did, and the page says it too", async ({ page, hasTouch, browserName }) => {
  await page.goto(tooltips);
  if (browserName === "chromium") await page.context().grantPermissions(["clipboard-write"]);
  const copy = trigger(page, "Copy the import");
  const press = (target: Locator) => (hasTouch ? target.tap() : target.press("Enter"));
  await copy.focus();
  await press(copy);
  await expect(page.locator(".copied output")).toHaveText("Copied");
  if (!hasTouch) await expect(popup(page)).toHaveText("Copied");
});

test("tooltip: off it never shows, and an unusable button can still say why", async ({ page, hasTouch }) => {
  await page.goto(tooltips);
  const off = page.getByRole("button", { name: "Hints off" });
  await off.focus();
  await expect(off).toHaveAttribute("data-trigger-disabled");
  await expect(popup(page)).toHaveCount(0);

  const publish = trigger(page, why);
  await expect(publish).toHaveAttribute("aria-disabled", "true");
  await publish.focus();
  await expect(popup(page)).toHaveText(why);
  await publish.press("Enter");
  await expect(popup(page)).toHaveText(why);
  await publish.blur();
  await expect(popup(page)).toBeHidden();
  if (!hasTouch) {
    await publish.hover();
    await expect(popup(page)).toHaveText(why);
    await publish.click({ force: true });
    await expect(popup(page)).toHaveText(why);
  }
});

test("tooltip: the anatomy follows the specimen", async ({ page }) => {
  await page.goto(tooltips);
  const planes = page.locator(".sheet .aria");
  await expect(planes).toContainText("not in the document");
  await trigger(page, "Listen to the shell").focus();
  await expect(planes).toContainText("data-popup-open");
});

test("tooltip: in the playground the popup flips at an edge, and layers leave", async ({ page }) => {
  await page.goto(tooltips);
  const waves = trigger(page, "Make waves");
  const grip = page.getByRole("button", { name: "Move the tooltip (arrow keys)" });
  // each press glides from wherever the last one has got to, so it takes as many as it takes
  await expect(async () => {
    await grip.press("ArrowDown");
    await waves.focus();
    await expect(popup(page)).toHaveAttribute("data-side", "top", { timeout: 200 });
  }).toPass();
  await waves.blur();

  const code = page.getByRole("region", { name: "Code for the playground" });
  await expect(code).toContainText("tooltip.css");
  await page.getByRole("switch", { name: "Surface" }).uncheck();
  await page.getByRole("switch", { name: "Arrow" }).uncheck();
  await expect(code).not.toContainText("tooltip.css");
  await expect(code).not.toContainText("Tooltip.Arrow");
  // the switches were clicked, and only a focus that came by keyboard shows a tooltip
  const tabToWaves = async () => {
    await grip.focus();
    await page.keyboard.press("Tab");
    await expect(waves).toBeFocused();
  };
  await tabToWaves();
  await expect(popup(page)).toHaveAttribute("data-bare");
  await expect(popup(page).locator('[data-part="tooltip-arrow"]')).toHaveCount(0);
  await waves.blur();

  await page.getByRole("switch", { name: "Disabled" }).check();
  await tabToWaves();
  await expect(popup(page)).toHaveCount(0);
});
