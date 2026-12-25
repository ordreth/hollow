import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { combobox, option, pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/button";

standStill();
pageChecks(path);

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const press = (target: Locator, hasTouch: boolean | undefined) => (hasTouch ? target.tap() : target.click());

test("button: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const send = button(page, "Send an echo");
  const reach = button(page, "Still in reach");

  await send.press("Enter");
  await expect(page.getByText("Echoes: 1")).toBeVisible();
  await page.keyboard.press(" ");
  await expect(page.getByText("Echoes: 2")).toBeVisible();
  // the disabled one between them is passed over
  await page.keyboard.press("Tab");
  await expect(reach).toBeFocused();
  await expect(reach).toHaveAttribute("aria-disabled", "true");
  await page.keyboard.press("Enter");
  await page.keyboard.press(" ");
  await page.keyboard.press("Shift+Tab");
  await expect(send).toBeFocused();
  await expect(page.getByText("Echoes: 2")).toBeVisible();
});

test("button: a pointer or a finger presses it", async ({ page, hasTouch }) => {
  await page.goto(path);
  await press(button(page, "Send an echo"), hasTouch);
  await expect(page.getByText("Echoes: 1")).toBeVisible();
});

test("button: every look and size is there, and a sign alone has a name", async ({ page }) => {
  await page.goto(path);
  for (const name of ["Publish", "Preview", "Not now", "Delete project", "Small", "Medium", "Large"])
    await expect(button(page, name)).toBeVisible();
  for (const name of ["Add to favourites", "Print"])
    await expect(button(page, name)).toHaveAttribute("data-icon-only", "");
  await expect(button(page, "New file")).not.toHaveAttribute("data-icon-only");
});

test("button: while it works it keeps the focus and takes no second press", async ({ page }) => {
  await page.goto(path);
  const save = button(page, "Save changes");
  await save.press("Enter");
  const saving = button(page, "Saving…");
  await expect(saving).toBeFocused();
  await expect(saving).toHaveAttribute("aria-busy", "true");
  await expect(saving).toHaveAttribute("aria-disabled", "true");
  await saving.press("Enter");
  await expect(page.getByRole("status").filter({ hasText: "Saving your changes" })).toBeVisible();
  expect(await serious(new AxeBuilder({ page }).include('button[aria-busy="true"]'))).toEqual([]);
  await expect(page.getByRole("status").filter({ hasText: "All changes saved" })).toBeVisible();
  await expect(save).toBeFocused();
});

test("button: in a form it sends and clears only when its type says so", async ({ page, hasTouch }) => {
  await page.goto(path);
  const field = page.getByRole("textbox", { name: "Your email" });
  const sent = page.getByText("Subscribed you@example.com");

  await press(button(page, "Subscribe"), hasTouch);
  await expect(sent).toHaveCount(0);
  await field.fill("you@example.com");
  await press(button(page, "Subscribe"), hasTouch);
  await expect(sent).toBeVisible();
  await press(button(page, "Clear the form"), hasTouch);
  await expect(sent).toHaveCount(0);
  await expect(field).toHaveValue("");
  await field.fill("you@example.com");
  await field.press("Enter");
  await expect(sent).toBeVisible();
});

test("button: as a dialog's trigger and Close it opens, closes and gives focus back", async ({ page }) => {
  await page.goto(path);
  const trigger = button(page, "Rename file");
  const popup = '[data-part="dialog-popup"][data-open]';
  await expect(trigger).toHaveAttribute("data-part", "dialog-trigger");
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    await trigger.press("Enter");
    await expect(button(page, "Keep the name")).toBeFocused();
    expect(await serious(new AxeBuilder({ page }).include(popup))).toEqual([]);
    await button(page, "Keep the name").press("Enter");
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(trigger).toBeFocused();
  }
});

test("button: as a menu's trigger it opens the menu and gives focus back", async ({ page, hasTouch }) => {
  await page.goto(path);
  const trigger = button(page, "File actions");
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    await trigger.press("ArrowDown");
    await expect(page.getByRole("menuitem", { name: "Duplicate" })).toBeFocused();
    expect(await serious(new AxeBuilder({ page }).include('[data-part="dropdown-menu-popup"]'))).toEqual([]);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("menu")).toBeHidden();
    await expect(trigger).toBeFocused();
  }
  await press(trigger, hasTouch);
  await press(page.getByRole("menuitem", { name: "Duplicate" }), hasTouch);
  await expect(page.getByRole("menu")).toBeHidden();
});

test("button: as a tooltip's trigger it says its name to the eye", async ({ page, hasTouch }) => {
  await page.goto(path);
  const trigger = button(page, "Copy link");
  const tip = page.locator('[data-part="tooltip-popup"][data-open]');
  // a finger opens no tooltip: the name is on the button
  if (hasTouch) return;
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    await button(page, "File actions").focus();
    await page.keyboard.press("Tab");
    await expect(trigger).toBeFocused();
    await expect(tip).toHaveText("Copy link");
    expect(await serious(new AxeBuilder({ page }).include('[data-part="tooltip-popup"]'))).toEqual([]);
    await page.keyboard.press("Escape");
    await expect(tip).toHaveCount(0);
  }
});

test("button: disabled, another element, and a link that only looks like one", async ({ page, hasTouch }) => {
  await page.goto(path);
  await expect(button(page, "Unavailable")).toBeDisabled();

  const why = button(page, "Export report");
  await why.focus();
  await expect(why).toBeFocused();
  await expect(why).toHaveAccessibleDescription("Pick a date range first.");

  const span = page.getByRole("button", { name: /^A span, pressed/ });
  await press(span, hasTouch);
  await span.press("Enter");
  await span.press(" ");
  await expect(span).toHaveText("A span, pressed 3×");

  const link = page.getByRole("link", { name: "A link, not a button" });
  await expect(link).toHaveAttribute("data-button", "");
  await expect(button(page, "A link, not a button")).toHaveCount(0);
});

test("button: the anatomy follows the specimen", async ({ page }) => {
  await page.goto(path);
  const surface = page.locator('.sheet [data-part="button-root"]');
  await page.getByRole("textbox", { name: "Specimen label" }).fill("Whisper");
  await expect(surface).toHaveText("Whisper");
  await button(page, "Whisper").click();
  await expect(page.locator(".aria")).toContainText('aria-disabled="true"');
  await expect(surface).toHaveText("Listening…");
  await expect(page.getByText("The cave answered 1×.")).toBeVisible();
});

test("button: the playground dresses it, makes it wait and writes the code", async ({ page }) => {
  await page.goto(path);
  const stage = page.locator(".button-stage > [data-button]");
  const code = page.getByRole("region", { name: "Code for the playground" });
  const choose = async (label: string, value: string) => {
    await combobox(page, label).click();
    await option(page, value).click();
  };
  const flip = (name: string) => page.getByRole("switch", { name, exact: true }).click();

  await button(page, "Knock").click();
  await expect(page.getByText("Knocked 1×")).toBeVisible();
  await choose("Look", "danger");
  await choose("Size", "large");
  await expect(stage).toHaveAttribute("data-variant", "danger");
  await expect(code).toContainText('data-size="large"');

  await flip("Only the sign");
  await expect(stage).toHaveAttribute("data-icon-only", "");
  await expect(code).toContainText('aria-label="Knock"');

  await flip("Only the sign");
  await flip("Pending");
  await expect(stage).toHaveAccessibleName("Working…");
  await expect(stage).toHaveAttribute("aria-disabled", "true");
  await expect(code).toContainText("leading={<SpinnerIcon />}");
  await flip("Pending");

  await flip("Disabled");
  await expect(stage).toBeDisabled();
  await flip("Surface");
  await expect(code).not.toContainText("button.css");
});
