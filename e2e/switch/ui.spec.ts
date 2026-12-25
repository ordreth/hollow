import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/switch";

standStill();
pageChecks(path);

const control = (page: Page, name: string) => page.getByRole("switch", { name, exact: true });
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const press = (target: Locator, hasTouch: boolean | undefined) => (hasTouch ? target.tap() : target.click());
const examples = (page: Page) => page.locator("#examples");
const playground = (page: Page) => page.locator("#playground");
// the text of everything that describes a control, in order
const description = (target: Locator) =>
  target.evaluate((element) =>
    (element.getAttribute("aria-describedby") ?? "")
      .split(" ")
      .filter(Boolean)
      .map((id) => document.getElementById(id)?.textContent),
  );
// how far the knob is from the left end of its track, and from the right end
const knob = (target: Locator) =>
  target.evaluate((element) => {
    const track = element.getBoundingClientRect();
    const thumb = element.querySelector('[data-part="switch-thumb"]')?.getBoundingClientRect();
    return thumb ? [Math.round(thumb.left - track.left), Math.round(track.right - thumb.right)] : [];
  });

test("switch: a form that fails is accessible, light and dark", async ({ page }) => {
  await page.goto(path);
  await button(page, "Start the descent").click();
  await expect(examples(page).getByText("Clip it before going down.")).toBeVisible();
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    expect(await serious(new AxeBuilder({ page }).include("#examples"))).toEqual([]);
  }
});

test("switch: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const intake = control(page, "Intake valve");
  const drain = control(page, "Drain valve");
  const output = page.locator(".keyboard output");

  await intake.press(" ");
  await expect(intake).toBeChecked();
  await page.keyboard.press(" ");
  await expect(intake).not.toBeChecked();

  await page.keyboard.press("Enter");
  await expect(intake).toBeChecked();
  await expect(output).toBeEmpty();

  await page.keyboard.press("Tab");
  await expect(drain).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(button(page, "Set the valves")).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(drain).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(intake).toBeFocused();

  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(output).toHaveText("Open: intake.");
});

test("switch: a label beside it names it, turns it, and it acts at once", async ({ page, hasTouch }) => {
  await page.goto(path);
  const horn = control(page, "Flood horn");
  const output = examples(page).getByText(/^Running|^All quiet/);
  await expect(output).toHaveText("Running: Air pump.");
  expect(await description(horn)).toEqual(["Sounds when the water rises."]);

  await press(horn, hasTouch);
  await expect(output).toHaveText("Running: Air pump, Flood horn.");
  await press(examples(page).getByText("Air pump", { exact: true }), hasTouch);
  await expect(control(page, "Air pump")).not.toBeChecked();
  await press(horn, hasTouch);
  await expect(output).toHaveText("All quiet.");
});

test("switch: a required one is named, described, checked and sent", async ({ page, hasTouch }) => {
  await page.goto(path);
  const line = control(page, "My safety line is clipped");
  const crew = control(page, "Call the night crew");
  const output = examples(page).getByText(/^Line clipped/);

  expect(await description(crew)).toEqual(["They wake only if asked."]);
  await press(button(page, "Start the descent"), hasTouch);
  await expect(line).toBeFocused();
  await expect(line).toHaveAttribute("aria-invalid", "true");
  expect(await description(line)).toEqual(["Clip it before going down."]);
  await expect(output).toHaveCount(0);

  // the words turn it too
  await press(examples(page).getByText("My safety line is clipped"), hasTouch);
  await expect(line).toBeChecked();
  await expect(line).not.toHaveAttribute("aria-invalid");
  await press(button(page, "Start the descent"), hasTouch);
  await expect(output).toHaveText("Line clipped: yes. Night crew: asleep.");
  await press(crew, hasTouch);
  await press(button(page, "Start the descent"), hasTouch);
  await expect(output).toHaveText("Line clipped: yes. Night crew: called.");
});

test("switch: the knob carries a sign, moves to the other end, and takes a size", async ({ page, hasTouch }) => {
  await page.goto(path);
  const hatch = control(page, "Hatch open");
  await expect(hatch.locator("svg.lucide-check")).toBeVisible();
  const [left = 0, right = 0] = await knob(hatch);
  expect(left).toBeGreaterThan(right);
  await press(hatch, hasTouch);
  await expect(hatch.locator("svg.lucide-x")).toBeVisible();
  await expect.poll(() => knob(hatch)).toEqual([right, left]);

  const night = control(page, "Night light");
  await expect(night.locator("svg.lucide-sun")).toBeVisible();
  await press(night, hasTouch);
  await expect(night.locator("svg.lucide-moon")).toBeVisible();

  const winch = control(page, "Winch power");
  await expect(winch).toHaveCSS("width", "64px");
  await press(winch, hasTouch);
  await expect.poll(async () => (await knob(winch))[1]).toBe(2);
});

test("switch: every state is as it says, and only the live ones turn", async ({ page }) => {
  await page.goto(path);
  await expect(control(page, "Turned on")).toBeChecked();
  await expect(control(page, "Refused")).toHaveAttribute("aria-invalid", "true");
  await expect(control(page, "Only to read")).toHaveAttribute("aria-readonly", "true");
  for (const name of ["Only to read", "Out of use", "Out of use, on", "Ore lift", "Tunnel fan"]) {
    const before = await control(page, name).getAttribute("aria-checked");
    // dispatched, not clicked: Space on a control out of use scrolls the page, and a click by position would miss
    await control(page, name).dispatchEvent("click");
    await control(page, name).press(" ");
    await control(page, name).press("Enter");
    await expect(control(page, name), name).toHaveAttribute("aria-checked", before ?? "");
  }
  for (const name of ["Out of use", "Tunnel fan"])
    await expect(control(page, name)).toHaveAttribute("aria-disabled", "true");
});

test("switch: the playground changes rules, layers and direction", async ({ page }) => {
  await page.goto(path);
  const lamp = control(page, "Cave lamp");
  const sent = playground(page).locator("output");
  const toggle = (name: string) => control(page, name);

  await button(page, "Send the setting").click();
  await expect(lamp).toHaveAttribute("aria-invalid", "true");
  await lamp.click();
  await button(page, "Send the setting").click();
  await expect(sent).toHaveText("Sent: lamp on");

  await toggle("Read only").click();
  await lamp.click();
  await expect(lamp).toBeChecked();
  await toggle("Read only").click();

  // checked: at the right end, and at the left one in right-to-left text
  const [left = 0, right = 0] = await knob(lamp);
  expect(left).toBeGreaterThan(right);
  await toggle("Right to left").click();
  await expect.poll(() => knob(lamp)).toEqual([right, left]);

  await toggle("Icons").click();
  await expect(lamp.locator("svg")).toHaveCount(0);
  await toggle("Surface").click();
  await expect(lamp).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await toggle("Surface").click();
  await toggle("Disabled").click();
  await expect(lamp).toHaveAttribute("aria-disabled", "true");
});

test.describe("by finger", () => {
  test.use({ hasTouch: true });

  test("switch: a tap beside it turns it, and a tap on the words", async ({ page }) => {
    await page.goto(path);
    const horn = control(page, "Flood horn");
    await horn.scrollIntoViewIfNeeded();
    const at = await horn.boundingBox();
    // just above what is drawn, still inside what answers
    await page.touchscreen.tap((at?.x ?? 0) + (at?.width ?? 0) / 2, (at?.y ?? 0) - 6);
    await expect(horn).toBeChecked();
    await examples(page).getByText("Flood horn", { exact: true }).tap();
    await expect(horn).not.toBeChecked();
  });
});

test("switch: the anatomy follows its specimen", async ({ page }) => {
  await page.goto(path);
  const specimen = control(page, "Specimen switch");
  const layers = page.locator("#anatomy .exploder-stage");
  await expect(layers).toContainText('aria-checked="true"');
  await specimen.click();
  await expect(layers).toContainText('aria-checked="false"');
});
