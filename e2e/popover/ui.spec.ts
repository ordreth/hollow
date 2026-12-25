import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/popover";

standStill();
pageChecks(path);

// the anatomy draws a popup of its own, outside a positioner
const open = '[data-part="popover-positioner"] [data-part="popover-popup"][data-open]';
const popups = (page: Page) => page.locator(open);
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const dialog = (page: Page, name: string) => page.getByRole("dialog", { name, exact: true });
const press = (target: Locator, hasTouch: boolean | undefined) => (hasTouch ? target.tap() : target.click());
/** A press on the page beside whatever is open. */
const outside = (page: Page, hasTouch: boolean | undefined) =>
  hasTouch ? page.touchscreen.tap(8, 8) : page.mouse.click(8, 8);

// every trigger of the page that is on it from the start, and the name of what it opens
const all: [trigger: string, name: string][] = [
  ["What is inside?", "An empty room"],
  ["Hold the shell", "A hollow window"],
  ["About Marlowe", "Marlowe, skipper"],
  ["About Ines", "Ines, navigator"],
  ["About Tove", "Tove, cook"],
  ["Tide times", "Today at the harbour"],
  ["Rename the boat", "Rename the boat"],
  ["nautilus", "Nautilus"],
  ["Cast off", "Leave the pier?"],
  ["Every mooring", "Moorings"],
  ["Draft signal", "Draft signal"],
  ["Send a flare", "Flare"],
];

for (const [trigger, name] of all) {
  test(`popover, ${trigger}: opens by keyboard, is accessible open, and gives focus back`, async ({ page }) => {
    await page.goto(path);
    for (const colorScheme of schemes) {
      await page.emulateMedia({ colorScheme });
      await button(page, trigger).press("Enter");
      await expect(dialog(page, name)).toBeVisible();
      // the focus is moved in before anything is pressed
      await expect(page.locator(`${open}:focus-within`)).toBeVisible();
      expect(await serious(new AxeBuilder({ page }).include(open))).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(popups(page)).toHaveCount(0);
      await expect(button(page, trigger)).toBeFocused();
    }
  });
}

test("popover: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const trigger = button(page, "Send a flare");
  const position = page.getByRole("textbox", { name: "Position" });
  const stops = [position, button(page, "Fire"), button(page, "Put the flare away")];

  for (const key of ["Enter", "Space"]) {
    await trigger.press(key);
    await expect(position).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(popups(page)).toHaveCount(0);
    await expect(trigger).toBeFocused();
  }

  await trigger.press("Enter");
  await expect(position).toBeFocused();
  // back to the trigger it stays open
  await page.keyboard.press("Shift+Tab");
  await expect(trigger).toBeFocused();
  await expect(popups(page)).toHaveCount(1);
  await page.keyboard.press("Tab");
  for (const stop of stops) {
    await expect(stop).toBeFocused();
    await page.keyboard.press("Tab");
  }
  await expect(popups(page)).toHaveCount(0);
  await expect(trigger).not.toBeFocused();
});

test("popover: a press opens and closes it, and so does a press beside it", async ({ page, hasTouch }) => {
  await page.goto(path);
  const trigger = button(page, "Tide times");
  await press(trigger, hasTouch);
  await expect(dialog(page, "Today at the harbour")).toBeVisible();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await press(trigger, hasTouch);
  await expect(popups(page)).toHaveCount(0);
  await press(trigger, hasTouch);
  await press(button(page, "Close the tide times"), hasTouch);
  await expect(popups(page)).toHaveCount(0);
  await press(trigger, hasTouch);
  await expect(popups(page)).toHaveCount(1);
  await outside(page, hasTouch);
  await expect(popups(page)).toHaveCount(0);
});

test("popover: a field inside takes the focus, asks for a value and saves it", async ({ page, hasTouch }) => {
  await page.goto(path);
  await press(button(page, "Rename the boat"), hasTouch);
  const name = page.getByRole("textbox", { name: "New name" });
  await name.fill("");
  await press(button(page, "Paint it on"), hasTouch);
  await expect(page.getByText("A boat needs a name.")).toBeVisible();
  await name.fill("Sea Urchin");
  await name.press("Enter");
  await expect(popups(page)).toHaveCount(0);
  await expect(page.getByText("The boat is called Sea Urchin.")).toBeVisible();
});

test("popover: a resting pointer opens the word, and it may move onto it", async ({ page, hasTouch }) => {
  test.skip(!!hasTouch, "there is no pointer to rest on a phone");
  await page.goto(path);
  const word = button(page, "nautilus");
  await word.hover();
  await expect(dialog(page, "Nautilus")).toBeVisible();
  // hover moves no focus
  await expect(page.locator(`${open}:focus-within`)).toHaveCount(0);
  await popups(page).hover();
  await expect(popups(page)).toHaveCount(1);
  await page.mouse.move(0, 0);
  await expect(popups(page)).toHaveCount(0);
});

test("popover: a tap opens the word too", async ({ page, hasTouch }) => {
  test.skip(!hasTouch, "needs a touch screen");
  await page.goto(path);
  await button(page, "nautilus").tap();
  await expect(dialog(page, "Nautilus")).toBeVisible();
});

test("popover: one card travels between the triggers of a handle", async ({ page, hasTouch }) => {
  await page.goto(path);
  await press(button(page, "About Marlowe"), hasTouch);
  await expect(popups(page)).toContainText("Reads the sky");
  await popups(page).evaluate((element) => element.setAttribute("data-first", ""));
  const next = button(page, "About Tove");
  await press(next, hasTouch);
  await expect(popups(page)).toContainText("Soup at four.");
  // the same element, moved
  await expect(popups(page)).toHaveAttribute("data-first");
  await expect
    .poll(async () => {
      const [over, under] = [await popups(page).boundingBox(), await next.boundingBox()];
      return over && under && Math.abs(over.x + over.width / 2 - under.x - under.width / 2);
    })
    .toBeLessThan(2);
});

test("popover: a modal one holds the focus and dims the page", async ({ page }) => {
  await page.goto(path);
  await button(page, "Cast off").press("Enter");
  await expect(button(page, "Not yet")).toBeFocused();
  await expect(page.locator('[data-part="popover-backdrop"]')).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(button(page, "All aboard")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(button(page, "Not yet")).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(popups(page)).toHaveCount(0);
  await expect(page.getByText("Out at sea.")).toBeVisible();
});

test("popover: inside a dialog it is over it, takes a field, and Escape closes one at a time", async ({
  page,
  hasTouch,
}) => {
  await page.goto(path);
  await press(button(page, "Open the logbook"), hasTouch);
  const note = button(page, "Add a margin note");
  await note.press("Enter");
  const field = page.getByRole("textbox", { name: "Note" });
  await expect(field).toBeFocused();
  expect(await serious(new AxeBuilder({ page }).include(open))).toEqual([]);
  await field.fill("seals");
  // a press in it is not a press beside the dialog
  await press(field, hasTouch);
  await expect(field).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(popups(page)).toHaveCount(0);
  await expect(note).toBeFocused();
  await expect(dialog(page, "Logbook")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog(page, "Logbook")).toBeHidden();
  await expect(page.getByText("In the margin: seals")).toBeVisible();
});

test("popover: disabled it does not open, a long one scrolls, and a kept one keeps", async ({ page, hasTouch }) => {
  await page.goto(path);
  await expect(button(page, "Harbour closed")).toBeDisabled();

  await press(button(page, "Every mooring"), hasTouch);
  await expect(dialog(page, "Moorings")).toBeVisible();
  expect(await popups(page).evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
  await page.keyboard.press("Escape");

  const signal = page.getByRole("textbox", { name: "Signal" });
  await button(page, "Draft signal").press("Enter");
  await signal.fill("Fog coming in");
  await page.keyboard.press("Escape");
  await expect(popups(page)).toHaveCount(0);
  await button(page, "Draft signal").press("Enter");
  await expect(signal).toHaveValue("Fog coming in");
});

test("popover: the anatomy stays open while its planes are turned", async ({ page, hasTouch }) => {
  await page.goto(path);
  const planes = page.locator(".sheet .aria");
  await expect(planes).toContainText('aria-expanded="false"');
  await press(button(page, "What is inside?"), hasTouch);
  await expect(planes).toContainText('aria-expanded="true"');
  await press(page.getByRole("slider", { name: "Turn" }), hasTouch);
  await expect(dialog(page, "An empty room")).toBeVisible();
  await press(button(page, "Leave the room"), hasTouch);
  await expect(planes).toContainText('aria-expanded="false"');
});

test("popover: in the playground the popup flips at an edge, and layers leave", async ({ page }) => {
  await page.goto(path);
  const shell = button(page, "Hold the shell");
  const grip = button(page, "Move the popover (arrow keys)");
  // each press glides from wherever the last one has got to, so it takes as many as it takes
  await expect(async () => {
    await grip.press("ArrowDown");
    await shell.press("Enter");
    await expect(popups(page)).toHaveAttribute("data-side", "top", { timeout: 200 });
  }).toPass();
  await page.keyboard.press("Escape");

  const code = page.getByRole("region", { name: "Code for the playground" });
  await expect(code).toContainText("popover.css");
  for (const layer of ["Surface", "Arrow", "Icons"]) await page.getByRole("switch", { name: layer }).uncheck();
  await page.getByRole("switch", { name: "Backdrop" }).check();
  await expect(code).not.toContainText("popover.css");
  await expect(code).not.toContainText("Popover.Arrow");
  await expect(code).not.toContainText("CloseIcon");
  await expect(code).toContainText("backdrop={{}}");
  await shell.press("Enter");
  await expect(popups(page)).toHaveAttribute("data-bare");
  await expect(popups(page).locator('[data-part="popover-arrow"]')).toHaveCount(0);
  await expect(page.locator('[data-part="popover-backdrop"]')).toBeVisible();
});
