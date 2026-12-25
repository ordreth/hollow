import { expect, type Locator, type Page, test } from "@playwright/test";
import { pageChecks, standStill } from "../shared";

const path = "/__ui.html#/calendar";

standStill();
// the examples show the months around today, and names and weekdays go with them
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-15T12:00:00"));
});
pageChecks(path);

const example = (page: Page, name: string) => page.locator(`.calendar-${name}`);
const day = (within: Locator, date: string) => within.getByRole("button", { name: new RegExp(`, ${date}\\b`) });
const cell = (within: Locator, date: string) =>
  within.getByRole("gridcell").filter({ has: within.page().getByRole("button", { name: new RegExp(`, ${date}\\b`) }) });
const month = (within: Locator, name: string) => within.getByRole("grid", { name, exact: true });
const press = (target: Locator, hasTouch: boolean | undefined) => (hasTouch ? target.tap() : target.click());

test("calendar: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const here = example(page, "keys");
  const focus = async (key: string, date: string) => {
    await page.keyboard.press(key);
    await expect(day(here, date)).toBeFocused();
  };

  // one stop for the month, after its two buttons
  await here.getByRole("button", { name: "Go to the Previous Month" }).focus();
  await page.keyboard.press("Tab");
  await expect(here.getByRole("button", { name: "Go to the Next Month" })).toBeFocused();
  await focus("Tab", "December 15, 2026");
  await page.keyboard.press("Tab");
  await expect(here.locator('[data-part="calendar-root"] :focus')).toHaveCount(0);
  await page.keyboard.press("Shift+Tab");
  await expect(day(here, "December 15, 2026")).toBeFocused();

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
  await focus("Shift+ArrowRight", "January 19, 2027");
  await focus("Shift+ArrowLeft", "December 19, 2026");
  await focus("Shift+ArrowDown", "December 19, 2027");
  await focus("Shift+ArrowUp", "December 19, 2026");

  const chosen = here.getByRole("gridcell", { selected: true });
  await page.keyboard.press("Enter");
  await expect(chosen).toHaveText("19");
  await page.keyboard.press("Enter");
  await expect(chosen).toHaveCount(0);
  await page.keyboard.press("Space");
  await expect(chosen).toHaveText("19");
});

test("calendar: a press chooses a day and lets it go, and the buttons turn the month", async ({ page, hasTouch }) => {
  await page.goto(path);
  const here = example(page, "watch");
  await press(day(here, "December 3"), hasTouch);
  await expect(cell(here, "December 3")).toHaveAttribute("aria-selected", "true");
  await expect(here.getByRole("status").filter({ hasText: "We watch on Thursday, December 3." })).toBeVisible();
  await press(day(here, "December 3"), hasTouch);
  await expect(here.getByRole("gridcell", { selected: true })).toHaveCount(0);

  await press(here.getByRole("button", { name: "Go to the Next Month" }), hasTouch);
  await expect(month(here, "January 2027")).toBeVisible();
  await press(here.getByRole("button", { name: "Go to the Previous Month" }), hasTouch);
  await expect(month(here, "December 2026")).toBeVisible();
});

test("calendar: up to four days, and none on a Sunday", async ({ page, hasTouch }) => {
  await page.goto(path);
  const here = example(page, "market");
  const count = (text: string) => expect(here.getByText(text)).toBeVisible();
  for (const date of ["December 1", "December 2", "December 3", "December 4"]) await press(day(here, date), hasTouch);
  await count("4 of 4 stalls taken");
  // a fifth starts over, as react-day-picker does
  await press(day(here, "December 7"), hasTouch);
  await count("1 of 4 stalls taken");

  await expect(day(here, "December 13")).toBeDisabled();
  await day(here, "December 12").focus();
  await page.keyboard.press("ArrowRight");
  await expect(day(here, "December 14")).toBeFocused();
});

test("calendar: a stay is two days, and does not run over one that is taken", async ({ page, hasTouch }) => {
  await page.goto(path);
  const here = example(page, "cabin");
  await expect(month(here, "December 2026")).toBeVisible();
  await expect(month(here, "January 2027")).toBeVisible();
  await expect(day(here, "December 14, 2026")).toBeDisabled();
  await expect(day(here, "December 25, 2026")).toBeDisabled();

  await press(day(here, "December 16, 2026"), hasTouch);
  await press(day(here, "December 18, 2026"), hasTouch);
  await expect(here.getByText("2 nights in the cabin")).toBeVisible();
  await expect(cell(here, "December 16, 2026")).toHaveAttribute("data-range-start", "");
  await expect(cell(here, "December 17, 2026")).toHaveAttribute("data-range-middle", "");
  await expect(cell(here, "December 18, 2026")).toHaveAttribute("data-range-end", "");

  await press(day(here, "December 29, 2026"), hasTouch);
  await expect(here.getByRole("gridcell", { selected: true })).toHaveText("29");
  await expect(here.getByText("Choose the day you arrive")).toBeVisible();
  // January has a cell for that day too, not shown: it must not carry the choice
  await expect(here.locator('[data-part="calendar-day"][data-hidden][data-day="2026-12-29"]')).toHaveCSS(
    "visibility",
    "hidden",
  );
});

test("calendar: the dropdowns go to a month and a year", async ({ page }) => {
  await page.goto(path);
  const here = example(page, "birthday");
  await here.getByRole("combobox", { name: "Year of birth" }).selectOption("1975");
  await here.getByRole("combobox", { name: "Month of birth" }).selectOption({ label: "March" });
  await expect(month(here, "March 1975")).toBeVisible();
  await day(here, "March 3, 1975").click();
  await expect(here.getByText("Born on March 3, 1975.")).toBeVisible();
});

test("calendar: week numbers, the days around, shut Mondays and a moon", async ({ page }) => {
  await page.goto(path);
  const here = example(page, "observatory");
  await expect(here.getByRole("rowheader", { name: "Week 51" })).toBeVisible();
  await expect(here.locator('[data-part="calendar-day"][data-outside]').first()).toBeVisible();
  await expect(day(here, "December 14, 2026")).toBeDisabled();
  await expect(here.locator('[data-part="calendar-day"].calendar-moon')).not.toHaveCount(0);
  // required: the chosen night stays
  await day(here, "December 15, 2026").click();
  await expect(here.getByRole("gridcell", { selected: true })).toHaveText("15");
});

test("calendar: a month that slides in leaves nothing behind", async ({ page }) => {
  for (const reducedMotion of ["reduce", "no-preference"] as const) {
    await page.emulateMedia({ reducedMotion });
    await page.goto(path);
    // the same address again is no new page without this
    await page.reload();
    const here = example(page, "observatory");
    await here.getByRole("button", { name: "Go to the Next Month" }).click();
    await here.getByRole("button", { name: "Go to the Next Month" }).click();
    await expect(month(here, "February 2027")).toBeVisible();
    await expect(here.locator('[data-part="calendar-month"]')).toHaveCount(1);
  }
});

test("calendar: other languages, and the arrows turned right to left", async ({ page }) => {
  await page.goto(path);
  const [portuguese, arabic] = await example(page, "languages").locator('[data-part="calendar-root"]').all();
  if (!portuguese || !arabic) throw new Error("two calendars are expected");
  await expect(month(portuguese, "dezembro 2026")).toBeVisible();
  await expect(arabic).toHaveAttribute("dir", "rtl");

  await arabic.locator('button[data-part="calendar-day-button"][tabindex="0"]').focus();
  await page.keyboard.press("ArrowLeft");
  await expect(arabic.locator("button:focus")).toHaveText("١٦");
  await page.keyboard.press("ArrowRight");
  await expect(arabic.locator("button:focus")).toHaveText("١٥");

  // the button to the month before is on the right, and its sign points there
  const previous = arabic.locator('[data-part="calendar-previous"]');
  const next = arabic.locator('[data-part="calendar-next"]');
  const [before, after] = [await previous.boundingBox(), await next.boundingBox()];
  expect(before?.x).toBeGreaterThan(after?.x ?? Number.POSITIVE_INFINITY);
  await expect(previous.locator("svg")).toHaveCSS("scale", "-1 1");
});

test("calendar: the playground turns round, and takes its surface off", async ({ page }) => {
  await page.goto(path);
  const stage = page.locator(".calendar-stage");
  const console_ = page.locator("#playground .console");
  await console_.getByRole("switch", { name: "Right to left" }).click();
  await expect(stage.locator('[data-part="calendar-root"]')).toHaveAttribute("dir", "rtl");
  await console_.getByRole("switch", { name: "Week numbers" }).click();
  await expect(stage.getByRole("rowheader").first()).toBeVisible();
  await console_.getByRole("switch", { name: "Surface" }).click();
  await expect(stage.locator('[data-part="calendar-root"]')).toHaveAttribute("data-bare", "true");
});
