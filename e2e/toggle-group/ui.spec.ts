import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/toggle-group";

standStill();
pageChecks(path);

const control = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const flag = (page: Page, name: string) => page.getByRole("switch", { name, exact: true });
const press = (target: Locator, hasTouch: boolean | undefined) => (hasTouch ? target.tap() : target.click());
const examples = (page: Page) => page.locator("#examples");
const down = (target: Locator) => expect(target).toHaveAttribute("aria-pressed", "true");
const up = (target: Locator) => expect(target).toHaveAttribute("aria-pressed", "false");
const spot = async (target: Locator) => {
  const found = await target.boundingBox();
  if (!found) throw new Error("not on screen");
  return found;
};
// presses a key, and says where focus has to be then
const goes = async (page: Page, key: string, name: string) => {
  await page.keyboard.press(key);
  await expect(control(page, name), `${key} to ${name}`).toBeFocused();
};

test("toggle-group: pressed ones are accessible, light and dark", async ({ page }) => {
  await page.goto(path);
  for (const name of ["Align right", "Ropes", "Table", "Haul", "Italic"]) await control(page, name).click();
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    expect(await serious(new AxeBuilder({ page }).include("#examples").include("#playground"))).toEqual([]);
  }
});

test("toggle-group: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  await control(page, "Dig").focus();

  await goes(page, "ArrowRight", "Haul");
  await goes(page, "ArrowRight", "Climb");
  await goes(page, "ArrowRight", "Dig");
  await goes(page, "ArrowLeft", "Climb");
  await goes(page, "Home", "Dig");
  await goes(page, "End", "Climb");
  // moving presses nothing
  for (const name of ["Dig", "Haul", "Climb"]) await up(control(page, name));

  await page.keyboard.press(" ");
  await down(control(page, "Climb"));
  await page.keyboard.press("Enter");
  await up(control(page, "Climb"));

  // the whole group is one stop
  await goes(page, "Tab", "Ten");
  await goes(page, "ArrowDown", "Fifty");
  await goes(page, "ArrowUp", "Ten");
  await goes(page, "ArrowUp", "Ninety");
  await goes(page, "Home", "Ten");
  await goes(page, "End", "Ninety");
  await goes(page, "Shift+Tab", "Climb");
  await goes(page, "Tab", "Ninety");
});

test("toggle-group: one at a time, and pressed again none", async ({ page, hasTouch }) => {
  await page.goto(path);
  const left = control(page, "Align left");
  const right = control(page, "Align right");
  const text = examples(page).getByText("Notes from the third chamber");

  await down(left);
  await press(right, hasTouch);
  await down(right);
  await up(left);
  await expect(text).toHaveCSS("text-align", "right");
  await press(right, hasTouch);
  await up(right);
  await expect(text).toHaveCSS("text-align", "start");
});

test("toggle-group: several at once", async ({ page, hasTouch }) => {
  await page.goto(path);
  const output = examples(page).getByText(/^Shown:|^A bare map/);
  await expect(output).toHaveText("Shown: Water.");
  await press(control(page, "Ropes"), hasTouch);
  await expect(output).toHaveText("Shown: Water, Ropes.");
  await press(control(page, "Water"), hasTouch);
  await press(control(page, "Ropes"), hasTouch);
  await expect(output).toHaveText("A bare map.");
});

test("toggle-group: a controlled one is never left with none", async ({ page, hasTouch }) => {
  await page.goto(path);
  const output = examples(page).getByText(/^Looking at/);
  await press(control(page, "Chart"), hasTouch);
  await down(control(page, "Chart"));
  await press(control(page, "Profile"), hasTouch);
  await up(control(page, "Chart"));
  await expect(output).toHaveText("Looking at: Profile.");
});

test("toggle-group: a vertical one stacks and takes the arrows up and down", async ({ page }) => {
  await page.goto(path);
  const camp = control(page, "Surface camp");
  const ledge = control(page, "Long ledge");
  expect((await spot(ledge)).y).toBeGreaterThan((await spot(camp)).y);
  expect((await spot(ledge)).x).toBe((await spot(camp)).x);
  await camp.focus();
  await goes(page, "ArrowDown", "Long ledge");
  await page.keyboard.press("ArrowRight");
  await expect(ledge).toBeFocused();
  await goes(page, "ArrowUp", "Surface camp");
});

test("toggle-group: what is out of use is passed over and not pressed", async ({ page }) => {
  await page.goto(path);
  await control(page, "East").focus();
  await goes(page, "ArrowRight", "West");
  await goes(page, "ArrowLeft", "East");
  for (const name of ["Flooded", "Low", "High"]) {
    const target = control(page, name);
    await expect(target).toBeDisabled();
    await expect(target).toHaveCSS("opacity", "0.5");
    const before = await target.getAttribute("aria-pressed");
    // forced: Playwright waits for a disabled control
    await target.click({ force: true });
    await expect(target).toHaveAttribute("aria-pressed", before ?? "");
  }
});

test("toggle-group: the playground changes rules, layers and direction", async ({ page }) => {
  await page.goto(path);
  const bold = control(page, "Bold");
  const italic = control(page, "Italic");
  const strike = control(page, "Strikethrough");
  const word = page.locator(".toggle-group-word");
  const output = page.locator("#playground output");

  await italic.click();
  await expect(output).toHaveText("Pressed: bold, italic");
  await expect(word).toHaveCSS("font-style", "italic");
  // one at a time keeps the first
  await flag(page, "Multiple").click();
  await expect(output).toHaveText("Pressed: bold");
  await italic.click();
  await up(bold);

  await bold.focus();
  await goes(page, "ArrowLeft", "Strikethrough");
  await flag(page, "Loop focus").click();
  await strike.focus();
  await page.keyboard.press("ArrowRight");
  await expect(strike).toBeFocused();

  await flag(page, "Right to left").click();
  await expect.poll(async () => (await spot(bold)).x > (await spot(italic)).x).toBe(true);
  await bold.focus();
  await goes(page, "ArrowLeft", "Italic");

  await page.getByRole("combobox", { name: "Orientation", exact: true }).click();
  await page.getByRole("option", { name: "vertical", exact: true }).click();
  await expect.poll(async () => (await spot(italic)).y > (await spot(bold)).y).toBe(true);
  await bold.focus();
  await goes(page, "ArrowDown", "Italic");

  await flag(page, "Surface").click();
  await expect(bold).toHaveCSS("border-top-left-radius", "0px");
  await flag(page, "Surface").click();
  await flag(page, "Disabled").click();
  await expect(bold).toBeDisabled();
});

test.describe("by finger", () => {
  test.use({ hasTouch: true });

  test("toggle-group: a tap presses one and releases the other", async ({ page }) => {
    await page.goto(path);
    await control(page, "Align center").tap();
    await down(control(page, "Align center"));
    await up(control(page, "Align left"));
  });
});

test("toggle-group: the anatomy follows its specimen", async ({ page }) => {
  await page.goto(path);
  const layers = page.locator("#anatomy .exploder-stage");
  await expect(layers).toContainText("value: [N]");
  await control(page, "Specimen east").click();
  await expect(layers).toContainText("value: [E]");
});
