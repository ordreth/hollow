import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { combobox, listbox, option, pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/dialog";

standStill();
pageChecks(path);

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const dialog = (page: Page, name: string) => page.getByRole("dialog", { name, exact: true });
const popups = '[data-part="dialog-popup"][data-open]';
/** A press on the page beside whatever is open. */
const outside = (page: Page, hasTouch: boolean | undefined) =>
  hasTouch ? page.touchscreen.tap(8, 8) : page.mouse.click(8, 8);
const press = (target: Locator, hasTouch: boolean | undefined) => (hasTouch ? target.tap() : target.click());

// every trigger on the page of Dialog, and the name of what it opens
const all: [trigger: string, name: string][] = [
  ["Open the specimen", "Leave the cave?"],
  ["Open the dialog", "A hollow window"],
  ["Archive project", "Archive this project?"],
  ["Delete account", "Delete your account?"],
  ["New task", "New task"],
  ["Write a note", "A note"],
  ["Share logo.svg", "Share logo.svg?"],
  ["Read the house rules", "House rules"],
  ["Show the tip", "A tip"],
  ["Open the draft", "Draft"],
  ["No title shown", "Keyboard shortcut"],
  ["Nothing to press", "Saved"],
  ["Your own button", "Rendered by you"],
  ["Try the keys", "Send a postcard"],
];

// The popup is found by its attributes, and the names are checked in a test of their own.
for (const [trigger] of all) {
  test(`dialog, ${trigger}: opens by keyboard, is accessible open, and gives focus back`, async ({ page }) => {
    await page.goto(path);
    const opener = page.locator(`button:text-is("${trigger}")`);
    for (const colorScheme of schemes) {
      await page.emulateMedia({ colorScheme });
      await opener.press("Enter");
      // the focus is moved in before anything is pressed
      await expect(page.locator(`${popups}:focus-within`)).toBeVisible();
      expect(await serious(new AxeBuilder({ page }).include(popups))).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(page.locator(popups)).toHaveCount(0);
      await expect(opener).toBeFocused();
    }
  });
}

test("dialog: every one has its name", async ({ page }) => {
  await page.goto(path);
  for (const [trigger, name] of all) {
    await button(page, trigger).press("Enter");
    await expect(dialog(page, name)).toBeVisible();
    await expect(page.locator(`${popups}:focus-within`)).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog(page, name)).toBeHidden();
  }
});

test("dialog: the whole page is accessible behind an open one", async ({ page }) => {
  test.slow(true, "axe walks a whole page");
  await page.goto(path);
  await button(page, "Archive project").press("Enter");
  await expect(page.locator(`${popups}:focus-within`)).toBeVisible();
  // what is behind is dimmed on purpose and cannot be used; its contrast is checked above, with nothing open
  expect(await serious(new AxeBuilder({ page }).disableRules(["color-contrast"]))).toEqual([]);
});

test("dialog: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const trigger = button(page, "Try the keys");
  const card = dialog(page, "Send a postcard");
  const stops = [
    page.getByRole("textbox", { name: "To whom" }),
    button(page, "Cancel"),
    button(page, "Send"),
    button(page, "Close the postcard"),
  ];

  await trigger.press("Enter");
  await expect(stops[0] as Locator).toBeFocused();
  // round and round, both ways
  for (const stop of [...stops.slice(1), stops[0] as Locator]) {
    await page.keyboard.press("Tab");
    await expect(stop).toBeFocused();
  }
  await page.keyboard.press("Shift+Tab");
  await expect(stops[3] as Locator).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(card).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.press(" ");
  await expect(stops[0] as Locator).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press(" ");
  await expect(card).toBeHidden();
  await expect(trigger).toBeFocused();
  await page.keyboard.press("Enter");
  // a key pressed before the focus has moved in goes to the trigger
  await expect(stops[0] as Locator).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(card).toBeHidden();
});

test("dialog: a pointer opens it, and a button or a press beside it closes it", async ({ page, hasTouch }) => {
  await page.goto(path);
  const trigger = button(page, "Archive project");
  const archive = dialog(page, "Archive this project?");

  await press(trigger, hasTouch);
  await expect(archive).toBeVisible();
  // a finger gets no ring around a button it did not choose, and no keyboard over a field
  if (hasTouch) await expect(page.locator(popups)).toBeFocused();
  else await expect(button(page, "Keep it")).toBeFocused();
  await outside(page, hasTouch);
  await expect(archive).toBeHidden();

  await press(trigger, hasTouch);
  await press(button(page, "Close"), hasTouch);
  await expect(archive).toBeHidden();

  await press(trigger, hasTouch);
  await press(button(page, "Archive"), hasTouch);
  await expect(button(page, "Archived. Again?")).toBeVisible();
});

test("dialog: one that waits for an answer ignores a press beside it", async ({ page, hasTouch }) => {
  await page.goto(path);
  await press(button(page, "Delete account"), hasTouch);
  if (!hasTouch) await expect(button(page, "Keep my account")).toBeFocused();
  await outside(page, hasTouch);
  await expect(dialog(page, "Delete your account?")).toBeVisible();
  await press(button(page, "Keep my account"), hasTouch);
  await expect(dialog(page, "Delete your account?")).toBeHidden();
});

test("dialog: a Select opened in one is closed first, and alone", async ({ page, hasTouch }) => {
  await page.goto(path);
  const task = dialog(page, "New task");
  await press(button(page, "New task"), hasTouch);

  await press(combobox(page, "Priority"), hasTouch);
  await expect(listbox(page)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(listbox(page)).toBeHidden();
  await expect(task).toBeVisible();

  await press(combobox(page, "Priority"), hasTouch);
  // a press before the list is there has only the dialog to close
  await expect(listbox(page)).toBeVisible();
  await outside(page, hasTouch);
  await expect(listbox(page)).toBeHidden();
  await expect(task).toBeVisible();

  await press(combobox(page, "Priority"), hasTouch);
  await press(option(page, "Urgent"), hasTouch);
  await expect(combobox(page, "Priority")).toHaveText("Urgent");
  await outside(page, hasTouch);
  await expect(task).toBeHidden();
});

test("dialog: a form in one closes once it is in order", async ({ page }) => {
  await page.goto(path);
  await button(page, "New task").click();
  await button(page, "Add task").click();
  await expect(page.getByText("Say what the task is.")).toBeVisible();
  await page.getByRole("textbox", { name: "What has to happen" }).fill("Ship");
  await page.keyboard.press("Enter");
  await expect(dialog(page, "New task")).toBeHidden();
  await expect(page.getByText("Added: Ship (Normal)")).toBeVisible();
  await expect(button(page, "New task")).toBeFocused();
});

test("dialog: a second one over the first takes Escape and presses alone", async ({ page, hasTouch }) => {
  await page.goto(path);
  const note = dialog(page, "A note");
  const ask = dialog(page, "Discard the changes?");
  const under = page.locator('[data-part="dialog-popup"][data-nested-dialog-open]');

  await press(button(page, "Write a note"), hasTouch);
  await page.getByRole("textbox", { name: "Your note" }).fill("hello");
  await page.keyboard.press("Escape");
  await expect(ask).toBeVisible();
  await expect(under).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(ask).toBeHidden();
  await expect(under).toHaveCount(0);
  await expect(page.getByRole("textbox", { name: "Your note" })).toHaveValue("hello");

  await outside(page, hasTouch);
  await expect(ask).toBeVisible();
  await outside(page, hasTouch);
  await expect(ask).toBeHidden();
  await expect(note).toBeVisible();

  await press(button(page, "Done"), hasTouch);
  await press(button(page, "Discard"), hasTouch);
  await expect(note).toBeHidden();

  // saved words are not asked about
  await press(button(page, "Write a note"), hasTouch);
  await page.getByRole("textbox", { name: "Your note" }).fill("kept");
  await press(button(page, "Save note"), hasTouch);
  await expect(note).toBeHidden();
  await press(button(page, "Write a note"), hasTouch);
  await expect(page.getByRole("textbox", { name: "Your note" })).toHaveValue("kept");
  await page.keyboard.press("Escape");
  await expect(note).toBeHidden();
});

test("dialog: a long one opens at its top and scrolls, and the page stays", async ({ page, isMobile }) => {
  await page.goto(path);
  const trigger = button(page, "Read the house rules");
  await trigger.focus();
  const before = await page.evaluate(() => scrollY);
  await trigger.press("Enter");
  const box = page.locator('[data-part="dialog-viewport"][data-open]');
  await expect(dialog(page, "House rules")).toBeVisible();
  await expect(page.getByRole("heading", { name: "House rules" })).toBeInViewport();
  expect(await box.evaluate((el) => el.scrollHeight - el.clientHeight)).toBeGreaterThan(0);
  expect(await box.evaluate((el) => el.scrollTop)).toBe(0);
  // a phone's WebKit takes no wheel
  if (!isMobile) {
    await page.mouse.move(8, 8);
    for (let turn = 0; turn < 3; turn += 1) await page.mouse.wheel(0, 2000);
    await expect(button(page, "I have read them")).toBeInViewport();
  }
  expect(await page.evaluate(() => scrollY)).toBe(before);
  await button(page, "I have read them").click();
  await expect(dialog(page, "House rules")).toBeHidden();
});

test("dialog: many triggers share one, which is told who asked", async ({ page, hasTouch }) => {
  await page.goto(path);
  await press(button(page, "Share budget.xlsx"), hasTouch);
  await press(button(page, "Share it"), hasTouch);
  await expect(page.getByText("Shared budget.xlsx")).toBeVisible();
  await button(page, "Share talk.pdf").press("Enter");
  await expect(dialog(page, "Share talk.pdf?")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(button(page, "Share talk.pdf")).toBeFocused();
});

test("dialog: one that is not modal leaves the page usable", async ({ page, hasTouch }) => {
  await page.goto(path);
  const tip = dialog(page, "A tip");
  await press(button(page, "Show the tip"), hasTouch);
  await expect(tip).toBeVisible();
  await expect(page.locator('[data-part="dialog-backdrop"][data-open]')).toHaveCount(0);
  await outside(page, hasTouch);
  // something else on the page takes a press
  await press(button(page, "Delete account"), hasTouch);
  await expect(dialog(page, "Delete your account?")).toBeVisible();
  await press(button(page, "Keep my account"), hasTouch);
  await expect(tip).toBeVisible();
  await press(button(page, "Close the tip"), hasTouch);
  await expect(tip).toBeHidden();
});

test("dialog: kept mounted, it keeps what was typed and stays out of the way", async ({ page, hasTouch }) => {
  await page.goto(path);
  const text = page.locator('textarea[aria-label="Draft text"]');
  await expect(text).toBeHidden();
  await press(button(page, "Open the draft"), hasTouch);
  await text.fill("still here");
  await press(button(page, "Close the draft"), hasTouch);
  await expect(text).toBeHidden();
  // the hidden box takes no press: the page under it does
  await press(button(page, "Open the draft"), hasTouch);
  await expect(text).toHaveValue("still here");
});

test("dialog: a disabled trigger opens nothing", async ({ page }) => {
  await page.goto(path);
  await expect(button(page, "Disabled")).toBeDisabled();
  await button(page, "Disabled").click({ force: true });
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("dialog: the anatomy follows the specimen", async ({ page }) => {
  await page.goto(path);
  await page.getByRole("textbox", { name: "Specimen title" }).fill("Stay a while?");
  await expect(page.locator('.sheet [data-part="dialog-title"]')).toHaveText("Stay a while?");
  await expect(page.locator(".aria")).toContainText('aria-expanded="false"');
  await button(page, "Open the specimen").click();
  await expect(dialog(page, "Stay a while?")).toBeVisible();
  await expect(page.locator(".aria")).toContainText('aria-expanded="true"');
  // not modal: the planes still turn while it is open
  await page.getByRole("slider", { name: "Turn" }).fill("10");
  await expect(dialog(page, "Stay a while?")).toBeVisible();
});

test("dialog: the playground places it, lets go of the page and says why it closed", async ({ page }) => {
  await page.goto(path);
  const popup = page.locator(popups);
  const code = page.getByRole("region", { name: "Code for the playground" });
  const tape = page.getByRole("list", { name: "What happened" }).getByRole("listitem");
  const choose = async (label: string, value: string) => {
    await combobox(page, label).click();
    await option(page, value).click();
    await expect(listbox(page)).toBeHidden();
  };

  await choose("Place", "side");
  await button(page, "Open the dialog").click();
  const size = page.viewportSize() ?? { width: 0, height: 0 };
  await expect
    .poll(async () => {
      const box = await popup.boundingBox();
      return box && [Math.round(box.x + box.width), Math.round(box.height)];
    })
    .toEqual([size.width, size.height]);
  await page.keyboard.press("Escape");
  await expect(popup).toHaveCount(0);
  await expect(tape).toHaveText(["open: trigger-press", "closed: escape-key"]);
  await expect(code).toContainText('className="side-panel"');

  await choose("Modality", "not modal");
  await expect(code).toContainText("modal={false}");
  await expect(code).toContainText("backdrop={null}");
  await page.getByRole("switch", { name: "Stays on press outside" }).check();
  await button(page, "Open the dialog").click();
  await expect(page.locator('[data-part="dialog-backdrop"][data-open]')).toHaveCount(0);
  await page.mouse.click(8, 8);
  await expect(popup).toHaveCount(1);
  await button(page, "Done").click();
  await expect(tape.last()).toHaveText("closed: close-press");

  await page.getByRole("switch", { name: "Surface" }).uncheck();
  await expect(code).not.toContainText("dialog.css");
});
