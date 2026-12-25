import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/checkbox";

standStill();
pageChecks(path);

const box = (page: Page, name: string) => page.getByRole("checkbox", { name, exact: true });
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const press = (target: Locator, hasTouch: boolean | undefined) => (hasTouch ? target.tap() : target.click());
const examples = (page: Page) => page.locator("#examples");
const playground = (page: Page) => page.locator("#playground");
// the text of everything that describes a control, in order
const description = (control: Locator) =>
  control.evaluate((element) =>
    (element.getAttribute("aria-describedby") ?? "")
      .split(" ")
      .filter(Boolean)
      .map((id) => document.getElementById(id)?.textContent),
  );
const states = (page: Page, names: string[]) =>
  Promise.all(names.map((name) => box(page, name).getAttribute("aria-checked")));
const permits = ["Every permit", "Night dive", "Deep shaft", "Sump crossing"];

test("checkbox: forms that fail are accessible, light and dark", async ({ page }) => {
  await page.goto(path);
  for (const name of ["Join the club", "Pack it"]) await button(page, name).click();
  await expect(examples(page).locator('[data-part="field-error"]')).toHaveCount(3);
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    expect(await serious(new AxeBuilder({ page }).include("#examples"))).toEqual([]);
  }
});

test("checkbox: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const trace = box(page, "Leave a trace");
  const friend = box(page, "Bring a friend");
  const output = page.locator(".keyboard output");

  await trace.press(" ");
  await expect(trace).toBeChecked();
  await page.keyboard.press(" ");
  await expect(trace).not.toBeChecked();
  await page.keyboard.press(" ");

  await page.keyboard.press("Tab");
  await expect(friend).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(button(page, "Sign the log")).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(friend).toBeFocused();
  await expect(output).toBeEmpty();

  await page.keyboard.press("Enter");
  await expect(friend).not.toBeChecked();
  await expect(output).toHaveText("Signed: trace.");
});

test("checkbox: a required one is named, described, checked and sent", async ({ page, hasTouch }) => {
  await page.goto(path);
  const rules = box(page, "Accept the cave rules");
  const letter = box(page, "Send me the monthly letter");
  const output = examples(page).getByText(/^Joined/);

  expect(await description(letter)).toEqual(["Twelve a year, never more."]);
  await press(button(page, "Join the club"), hasTouch);
  await expect(rules).toBeFocused();
  await expect(rules).toHaveAttribute("aria-invalid", "true");
  expect(await description(rules)).toEqual(["Accept them to join."]);
  await expect(output).toHaveCount(0);

  // the words tick it too
  await press(examples(page).getByText("Accept the cave rules"), hasTouch);
  await expect(rules).toBeChecked();
  await expect(rules).not.toHaveAttribute("aria-invalid");
  await press(button(page, "Join the club"), hasTouch);
  await expect(output).toHaveText("Joined, with the letter.");
  await press(letter, hasTouch);
  await press(button(page, "Join the club"), hasTouch);
  await expect(output).toHaveText("Joined.");
});

test("checkbox: a group is one question, with one error and one list", async ({ page, hasTouch }) => {
  await page.goto(path);
  const group = page.getByRole("group", { name: "What to pack", exact: true });
  await expect(group.getByRole("checkbox")).toHaveCount(3);
  expect(await description(box(page, "Rope"))).toEqual(["Sixty metres."]);

  await press(button(page, "Pack it"), hasTouch);
  await expect(page.getByText("Take something with you.")).toBeVisible();
  await expect(box(page, "Rope")).toBeFocused();
  expect(await description(box(page, "Rope"))).toContain("Take something with you.");

  await press(box(page, "Dry bag"), hasTouch);
  await expect(page.getByText("Take something with you.")).toBeHidden();
  await press(examples(page).getByText("Headlamp"), hasTouch);
  await press(button(page, "Pack it"), hasTouch);
  await expect(examples(page).getByText(/^Packed/)).toHaveText("Packed: bag, lamp.");
});

test("checkbox: a parent says all, some or none, and ticks them", async ({ page, hasTouch }) => {
  await page.goto(path);
  const every = box(page, "Every permit");
  await expect(every).toHaveAttribute("aria-checked", "mixed");
  const controls = (await every.getAttribute("aria-controls"))?.split(" ") ?? [];
  expect(controls).toHaveLength(3);
  for (const id of controls) await expect(page.locator(`[id="${id}"]`)).toHaveRole("checkbox");

  await press(every, hasTouch);
  expect(await states(page, permits)).toEqual(["true", "true", "true", "true"]);
  await expect(page.getByText("3 of 3 held.")).toBeVisible();
  await press(every, hasTouch);
  expect(await states(page, permits)).toEqual(["false", "false", "false", "false"]);
  await press(every, hasTouch);
  expect(await states(page, permits)).toEqual(["mixed", "false", "true", "false"]);
  await press(box(page, "Deep shaft"), hasTouch);
  await expect(every).toHaveAttribute("aria-checked", "false");
});

test("checkbox: every state is as it says, and only the live ones change", async ({ page }) => {
  await page.goto(path);
  await expect(box(page, "Half ticked")).toHaveAttribute("aria-checked", "mixed");
  await expect(box(page, "Refused")).toHaveAttribute("aria-invalid", "true");
  await expect(box(page, "Only to read")).toHaveAttribute("aria-readonly", "true");
  for (const name of ["Only to read", "Out of use", "Out of use, ticked", "Upper gallery", "Lower gallery"]) {
    const before = await box(page, name).getAttribute("aria-checked");
    await box(page, name).click({ force: true });
    await box(page, name).press(" ");
    await expect(box(page, name), name).toHaveAttribute("aria-checked", before ?? "");
  }
  for (const name of ["Out of use", "Lower gallery"])
    await expect(box(page, name)).toHaveAttribute("aria-disabled", "true");
});

test("checkbox: a sign of your own, or the drawn one", async ({ page, hasTouch }) => {
  await page.goto(path);
  await expect(box(page, "Star this cave").locator("svg")).toBeVisible();
  const later = box(page, "Save it for later");
  await press(later, hasTouch);
  await expect(later).toBeChecked();
  await expect(later.locator('[data-part="checkbox-indicator"]')).toBeEmpty();
});

test("checkbox: the playground changes shape, rules and layers", async ({ page }) => {
  await page.goto(path);
  const helmet = box(page, "I have a helmet");
  const send = button(page, "Send the list");
  const sent = playground(page).locator("output");
  const toggle = (name: string) => page.getByRole("switch", { name, exact: true });
  const shape = async (name: string) => {
    await page.getByRole("combobox", { name: "Shape" }).click();
    await page.getByRole("option", { name, exact: true }).click();
  };

  await send.click();
  await expect(helmet).toHaveAttribute("aria-invalid", "true");
  await helmet.click();
  await send.click();
  await expect(sent).toHaveText("Sent: true");

  await toggle("Read only").click();
  await helmet.click();
  await expect(helmet).toBeChecked();
  await toggle("Read only").click();
  await toggle("Surface").click();
  await expect(helmet).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await toggle("Surface").click();

  await shape("group with a parent");
  await send.click();
  await expect(playground(page).getByText("Take something.")).toBeVisible();
  await box(page, "All supplies").click();
  await send.click();
  await expect(sent).toHaveText("Sent: Water, Chalk, Food");
  await toggle("Disabled").click();
  await expect(box(page, "Water")).toHaveAttribute("aria-disabled", "true");
});

test.describe("by finger", () => {
  test.use({ hasTouch: true });

  test("checkbox: a tap beside the box ticks it, and a tap on the words", async ({ page }) => {
    await page.goto(path);
    const rope = box(page, "Rope");
    await rope.scrollIntoViewIfNeeded();
    const at = await rope.boundingBox();
    // just outside what is drawn, still inside what answers
    await page.touchscreen.tap((at?.x ?? 0) - 6, (at?.y ?? 0) + (at?.height ?? 0) / 2);
    await expect(rope).toBeChecked();
    await examples(page).getByText("Rope", { exact: true }).tap();
    await expect(rope).not.toBeChecked();
  });
});

test("checkbox: the anatomy follows its specimen", async ({ page }) => {
  await page.goto(path);
  const specimen = box(page, "Specimen box");
  const layers = page.locator("#anatomy .exploder-stage");
  await expect(layers).toContainText('aria-checked="true"');
  await button(page, "Half tick it").click();
  await expect(specimen).toHaveAttribute("aria-checked", "mixed");
  await expect(layers).toContainText('aria-checked="mixed"');
  await specimen.click();
  await expect(layers).toContainText('aria-checked="false"');
});
