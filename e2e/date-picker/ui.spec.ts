import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/date-picker";

standStill();
// the calendars open on today, and names and weekdays go with it
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-15T12:00:00"));
});
pageChecks(path);

const open = "[data-date-picker][data-open]";
const popups = (page: Page) => page.locator(open);
const example = (page: Page, name: string) => page.locator(`.date-picker-${name}`);
const triggers = (within: Locator) => within.locator('[data-part="date-picker-trigger"]');
const day = (page: Page, date: string) => popups(page).getByRole("button", { name: new RegExp(`, ${date}\\b`) });
const press = (target: Locator, hasTouch: boolean | undefined) => (hasTouch ? target.tap() : target.click());

// every example that can be opened, the name of its popup, and where the focus lands in it
const all: [example: string, popup: string, focused: RegExp][] = [
  ["ferry", "Choose a date", /December 15, 2026/],
  ["permit", "Choose a date", /December 15, 2026/],
  ["lodge", "Choose the day of arrival", /December 15, 2026/],
  ["born", "Escolher a data de nascimento", /12 de junho de 1990/],
];

for (const [name, popup, focused] of all) {
  test(`date-picker, ${name}: opens by keyboard, is accessible open, and gives focus back`, async ({ page }) => {
    await page.goto(path);
    const trigger = triggers(example(page, name)).first();
    for (const colorScheme of schemes) {
      await page.emulateMedia({ colorScheme });
      await trigger.press("Enter");
      const dialog = page.getByRole("dialog", { name: popup, exact: true });
      await expect(dialog).toBeVisible();
      await expect(dialog.getByRole("button", { name: focused })).toBeFocused();
      expect(await serious(new AxeBuilder({ page }).include(open))).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(popups(page)).toHaveCount(0);
      await expect(trigger).toBeFocused();
    }
  });
}

test("date-picker: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const trigger = page.getByRole("button", { name: "Day to try the keys on" });
  const focus = async (key: string, date: string) => {
    await page.keyboard.press(key);
    await expect(day(page, date)).toBeFocused();
  };

  for (const key of ["Enter", "Space"]) {
    await trigger.press(key);
    await expect(day(page, "December 15, 2026")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(popups(page)).toHaveCount(0);
    await expect(trigger).toBeFocused();
  }

  await trigger.press("Enter");
  await expect(day(page, "December 15, 2026")).toBeFocused();
  await focus("ArrowRight", "December 16, 2026");
  await focus("ArrowLeft", "December 15, 2026");
  await focus("ArrowDown", "December 22, 2026");
  await focus("ArrowUp", "December 15, 2026");
  await focus("Home", "December 13, 2026");
  await focus("End", "December 19, 2026");
  await focus("PageDown", "January 19, 2027");
  await focus("PageUp", "December 19, 2026");
  await focus("Shift+PageDown", "December 19, 2027");
  await focus("Shift+PageUp", "December 19, 2026");

  await page.keyboard.press("Enter");
  await expect(popups(page)).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveText("December 19, 2026");
  await trigger.press("Space");
  await expect(day(page, "December 19, 2026")).toBeFocused();

  // back over the buttons of the month to the trigger, and it stays open
  await page.keyboard.press("Shift+Tab");
  await expect(popups(page).getByRole("button", { name: "Go to the Next Month" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(trigger).toBeFocused();
  await expect(popups(page)).toHaveCount(1);

  await trigger.press("Enter");
  await expect(popups(page)).toHaveCount(0);
  await trigger.press("Enter");
  await expect(day(page, "December 19, 2026")).toBeFocused();
  // on from the day, out of the calendar
  await page.keyboard.press("Tab");
  await expect(popups(page)).toHaveCount(0);
});

test("date-picker: a press opens it, chooses, and a press beside it closes", async ({ page, hasTouch }) => {
  await page.goto(path);
  const trigger = triggers(example(page, "ferry"));
  await expect(trigger).toHaveAccessibleName("Sailing day When do we cast off?");
  await press(trigger, hasTouch);
  await press(day(page, "December 17"), hasTouch);
  await expect(popups(page)).toHaveCount(0);
  await expect(trigger).toHaveAccessibleName("Sailing day December 17, 2026");

  await press(trigger, hasTouch);
  await expect(day(page, "December 17")).toBeFocused();
  if (hasTouch) await page.touchscreen.tap(8, 8);
  else await page.mouse.click(8, 8);
  await expect(popups(page)).toHaveCount(0);

  // the chosen day, pressed again, lets the date go
  await press(trigger, hasTouch);
  await press(day(page, "December 17"), hasTouch);
  await expect(trigger).toHaveText("When do we cast off?");
});

test("date-picker: a press on the label opens it, as a label does a button", async ({ page }) => {
  await page.goto(path);
  await example(page, "ferry").getByText("Sailing day").click();
  await expect(day(page, "December 15")).toBeFocused();
});

test("date-picker: a required date stops the form, and is sent as year-month-day", async ({ page }) => {
  await page.goto(path);
  const here = example(page, "permit");
  const trigger = triggers(here);
  const send = here.getByRole("button", { name: "Ask for the permit" });
  await send.click();
  await expect(here.getByText("A permit needs a day.")).toBeVisible();
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-invalid", "true");
  await expect(trigger).toHaveAccessibleDescription("The reserve is open from today on. A permit needs a day.");

  await trigger.press("Enter");
  await expect(day(page, "December 14")).toBeDisabled();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  await expect(here.getByText("A permit needs a day.")).toBeHidden();
  await send.click();
  await expect(here.getByText("Asked for 2026-12-16.")).toBeVisible();

  // required: pressed again, the day stays
  await trigger.press("Enter");
  await day(page, "December 16").click();
  await expect(trigger).toHaveText("December 16, 2026");
});

test("date-picker: one day bounds the other", async ({ page }) => {
  await page.goto(path);
  const [arrive, leave] = await triggers(example(page, "lodge")).all();
  if (!arrive || !leave) throw new Error("two pickers are expected");
  await expect(leave).toBeDisabled();
  await arrive.click();
  await day(page, "December 18").click();
  await expect(arrive).toHaveText("Fri, Dec 18");
  await leave.click();
  await expect(day(page, "December 18")).toBeDisabled();
  await day(page, "December 21").click();
  await expect(example(page, "lodge").getByText("3 nights at the lodge.")).toBeVisible();
});

test("date-picker: a disabled field and an invalid one show it", async ({ page }) => {
  await page.goto(path);
  const [sealed, mistaken] = await triggers(example(page, "states")).all();
  if (!sealed || !mistaken) throw new Error("two pickers are expected");
  await expect(sealed).toBeDisabled();
  await expect(sealed).toHaveAttribute("data-disabled", "");
  await expect(mistaken).toHaveAttribute("data-invalid", "");
  await expect(mistaken).toHaveAccessibleDescription("The log has no entry for that day.");
});

test("date-picker: inside a narrow screen, with a day large enough for a finger", async ({ page, hasTouch }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto(path);
  await press(triggers(example(page, "born")), hasTouch);
  const box = await popups(page).boundingBox();
  expect(box && box.x >= 0 && box.x + box.width <= 320).toBe(true);
  expect((await day(page, "13 de junho").boundingBox())?.width).toBeGreaterThanOrEqual(hasTouch ? 40 : 36);
});
