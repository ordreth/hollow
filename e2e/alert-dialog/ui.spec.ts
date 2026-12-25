import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { combobox, listbox, option, pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/alert-dialog";

standStill();
pageChecks(path);

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const alert = (page: Page, name: string) => page.getByRole("alertdialog", { name, exact: true });
const popups = '[data-part="alert-dialog-popup"][data-open]';
/** A press on the page beside whatever is open. */
const outside = (page: Page, hasTouch: boolean | undefined) =>
  hasTouch ? page.touchscreen.tap(8, 8) : page.mouse.click(8, 8);
const press = (target: Locator, hasTouch: boolean | undefined) => (hasTouch ? target.tap() : target.click());

// every trigger on the page of AlertDialog, and the name of what it opens
const all: [trigger: string, name: string][] = [
  ["Open the specimen", "Leave the cave?"],
  ["Empty the cave", "Empty the cave?"],
  ["Delete project", "Delete this project?"],
  ["Publish release", "Publish version 2.0?"],
  ["Sign out the laptop", "Sign out the laptop?"],
  ["No title shown", "Session expired"],
  ["With a cross", "Turn off backups?"],
  ["Your own button", "Rendered by you"],
  ["Try the keys", "Send the postcard?"],
];

// With axe the popup is found by its attributes, and the names are checked in a test of their own: in Playwright's
// Firefox, a lookup by role and name in a page that axe also walks crashes it.
for (const [trigger] of all) {
  test(`alert dialog, ${trigger}: opens by keyboard, is accessible open, and gives focus back`, async ({ page }) => {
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

test("alert dialog: every one has its name", async ({ page }) => {
  await page.goto(path);
  for (const [trigger, name] of all) {
    await button(page, trigger).press("Enter");
    await expect(alert(page, name)).toBeVisible();
    await expect(page.locator(`${popups}:focus-within`)).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(alert(page, name)).toBeHidden();
  }
});

test("alert dialog: the whole page is accessible behind an open one", async ({ page }) => {
  test.slow(true, "axe walks a whole page");
  await page.goto(path);
  await button(page, "Delete project").press("Enter");
  await expect(page.locator(`${popups}:focus-within`)).toBeVisible();
  // what is behind is dimmed on purpose and cannot be used; its contrast is checked above, with nothing open
  expect(await serious(new AxeBuilder({ page }).disableRules(["color-contrast"]))).toEqual([]);
});

test("alert dialog: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const trigger = button(page, "Try the keys");
  const card = alert(page, "Send the postcard?");
  const stops = [button(page, "Hold it"), button(page, "Send it"), button(page, "Close without sending")];

  await trigger.press("Enter");
  await expect(stops[0] as Locator).toBeFocused();
  // round and round, both ways
  for (const stop of [...stops.slice(1), stops[0] as Locator]) {
    await page.keyboard.press("Tab");
    await expect(stop).toBeFocused();
  }
  await page.keyboard.press("Shift+Tab");
  await expect(stops[2] as Locator).toBeFocused();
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
  await page.keyboard.press("Enter");
  await expect(card).toBeHidden();
});

test("alert dialog: a press beside it is not an answer", async ({ page, hasTouch }) => {
  await page.goto(path);
  const trigger = button(page, "Delete project");
  const ask = alert(page, "Delete this project?");

  await press(trigger, hasTouch);
  await expect(ask).toBeVisible();
  // the harmless answer has the focus; a finger gets no ring around a button it did not choose
  if (hasTouch) await expect(page.locator(popups)).toBeFocused();
  else await expect(button(page, "Keep project")).toBeFocused();
  await outside(page, hasTouch);
  await outside(page, hasTouch);
  await expect(ask).toBeVisible();
  await press(button(page, "Keep project"), hasTouch);
  await expect(ask).toBeHidden();
  await expect(page.getByText("Project deleted")).toBeHidden();

  await press(trigger, hasTouch);
  await press(button(page, "Delete for good"), hasTouch);
  await expect(ask).toBeHidden();
  await expect(page.getByText("Project deleted")).toBeVisible();
});

test("alert dialog: asked over a Dialog, it is answered first, and alone", async ({ page, hasTouch }) => {
  await page.goto(path);
  const editor = page.getByRole("dialog", { name: "Edit your name" });
  const ask = alert(page, "Throw away your changes?");
  const under = page.locator('[data-part="dialog-popup"][data-nested-dialog-open]');
  const field = page.getByRole("textbox", { name: "Display name" });
  const trigger = button(page, "Edit name");

  // nothing changed, nothing to ask
  await press(trigger, hasTouch);
  await press(button(page, "Close the editor"), hasTouch);
  await expect(editor).toBeHidden();

  await press(trigger, hasTouch);
  await field.fill("Echo");
  await page.keyboard.press("Escape");
  await expect(ask).toBeVisible();
  await expect(under).toHaveCount(1);
  await expect(button(page, "Keep editing")).toBeFocused();
  await outside(page, hasTouch);
  await expect(ask).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(ask).toBeHidden();
  await expect(under).toHaveCount(0);
  await expect(field).toHaveValue("Echo");

  await outside(page, hasTouch);
  await expect(ask).toBeVisible();
  await press(button(page, "Throw away"), hasTouch);
  await expect(ask).toBeHidden();
  await expect(editor).toBeHidden();
  await expect(page.getByText("Signed as Cave dweller")).toBeVisible();

  await press(trigger, hasTouch);
  await expect(field).toHaveValue("Cave dweller");
  await field.fill("Echo");
  await press(button(page, "Save name"), hasTouch);
  await expect(editor).toBeHidden();
  await expect(page.getByText("Signed as Echo")).toBeVisible();
});

test("alert dialog: one that waits for the work stays open until it is done", async ({ page, hasTouch }) => {
  await page.clock.install();
  await page.goto(path);
  const trigger = button(page, "Publish release");
  const ask = alert(page, "Publish version 2.0?");
  await press(trigger, hasTouch);
  await press(button(page, "Publish now"), hasTouch);
  const busy = button(page, "Publishing…");
  await expect(busy).toHaveAttribute("aria-disabled", "true");
  await page.keyboard.press("Escape");
  // forced: Playwright waits on a button that says it is disabled
  await button(page, "Not yet").click({ force: true });
  await busy.click({ force: true });
  await expect(ask).toBeVisible();
  await page.clock.runFor(2000);
  await expect(ask).toBeHidden();
  await expect(page.getByText("Version 2.0 is out")).toBeVisible();
  if (!hasTouch) await expect(trigger).toBeFocused();
});

test("alert dialog: many triggers share one, which is told who asked", async ({ page, hasTouch }) => {
  await page.goto(path);
  await press(button(page, "Sign out the phone"), hasTouch);
  await press(button(page, "Sign it out"), hasTouch);
  await expect(page.getByText("Signed out the phone")).toBeVisible();
  await button(page, "Sign out the tablet").press("Enter");
  await expect(alert(page, "Sign out the tablet?")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(button(page, "Sign out the tablet")).toBeFocused();
});

test("alert dialog: the cross is one more way to say no", async ({ page, hasTouch }) => {
  await page.goto(path);
  await press(button(page, "With a cross"), hasTouch);
  await press(button(page, "Leave backups on"), hasTouch);
  await expect(alert(page, "Turn off backups?")).toBeHidden();
});

test("alert dialog: a disabled trigger opens nothing", async ({ page }) => {
  await page.goto(path);
  await expect(button(page, "Disabled")).toBeDisabled();
  await button(page, "Disabled").click({ force: true });
  await expect(page.getByRole("alertdialog")).toHaveCount(0);
});

test("alert dialog: the anatomy follows the specimen", async ({ page }) => {
  await page.goto(path);
  await page.getByRole("textbox", { name: "Question" }).fill("Stay a while?");
  await expect(page.locator('.sheet [data-part="alert-dialog-title"]')).toHaveText("Stay a while?");
  await expect(page.locator(".aria")).toContainText('aria-expanded="false"');
  await button(page, "Open the specimen").click();
  await expect(alert(page, "Stay a while?")).toBeVisible();
  await expect(page.locator(".aria")).toContainText('aria-expanded="true"');
  await button(page, "Stay").click();
  await expect(page.getByText("You stayed.")).toBeVisible();
});

test("alert dialog: the playground says why it closed, and can refuse Escape", async ({ page }) => {
  await page.goto(path);
  const popup = page.locator(popups);
  const code = page.getByRole("region", { name: "Code for the playground" });
  // by its class: with the question open, the page behind is hidden from lookups by role
  const tape = page.locator(".alert-tape li");
  const choose = async (label: string, value: string) => {
    await combobox(page, label).click();
    await option(page, value).click();
    await expect(listbox(page)).toBeHidden();
  };

  await button(page, "Empty the cave").click();
  await page.mouse.click(8, 8);
  await expect(popup).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(popup).toHaveCount(0);
  await expect(tape).toHaveText(["open: trigger-press", "closed: escape-key"]);
  await expect(code).toContainText('className="alert-danger"');

  await choose("Escape", "is refused");
  await choose("The yes", "calm");
  await expect(code).toContainText("details.cancel()");
  await expect(code).toContainText('className="alert-yes"');
  await button(page, "Empty the cave").click();
  await expect(page.locator(`${popups}:focus-within`)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(tape.last()).toHaveText("refused: escape-key");
  await expect(popup).toHaveCount(1);
  await button(page, "Empty it").click();
  await expect(tape.last()).toHaveText("closed: close-press");

  await page.getByRole("switch", { name: "Surface" }).uncheck();
  await expect(code).not.toContainText("alert-dialog.css");
});
