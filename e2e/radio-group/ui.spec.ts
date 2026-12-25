import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const gallery = "/__ui.html#/radio-group";

standStill();
pageChecks(gallery);

const radio = (scope: Page | Locator, name: string) => scope.getByRole("radio", { name, exact: true });
const group = (page: Page, name: string) => page.getByRole("radiogroup", { name, exact: true });
const examples = (page: Page) => page.locator("#examples");
// the text of everything that describes a control, in order
const description = (control: Locator) =>
  control.evaluate((element) =>
    (element.getAttribute("aria-describedby") ?? "")
      .split(" ")
      .filter(Boolean)
      .map((id) => document.getElementById(id)?.textContent),
  );
// the choice that has focus is also the chosen one
const chosen = async (control: Locator) => {
  await expect(control).toBeFocused();
  await expect(control).toBeChecked();
};

test("radio-group: a form that fails is accessible, light and dark", async ({ page }) => {
  test.slow(true, "axe walks every example, twice");
  await page.goto(gallery);
  await page.getByRole("button", { name: "Join the club" }).click();
  await expect(examples(page).getByText("Pick a pass.")).toBeVisible();
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    expect(await serious(new AxeBuilder({ page }).include("#examples"))).toEqual([]);
  }
});

test("radio-group: the keys do what the gallery says", async ({ page }) => {
  await page.goto(gallery);
  const specimen = group(page, "Where next");
  const [higher, deeper, sideways] = [
    radio(specimen, "Higher"),
    radio(specimen, "Deeper"),
    radio(specimen, "Sideways"),
  ];

  // Tab comes in at the chosen one, and leaves with one press
  await deeper.focus();
  await page.keyboard.press("Shift+Tab");
  await expect(specimen.locator(":focus")).toHaveCount(0);
  await page.keyboard.press("Tab");
  await expect(deeper).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(specimen.locator(":focus")).toHaveCount(0);
  await page.keyboard.press("Shift+Tab");
  await expect(deeper).toBeFocused();

  for (const [key, to] of [
    ["ArrowDown", sideways],
    ["ArrowDown", higher],
    ["ArrowUp", sideways],
    ["ArrowRight", higher],
    ["ArrowLeft", sideways],
    ["ArrowUp", deeper],
  ] as const) {
    await page.keyboard.press(key);
    await chosen(to);
  }
});

test("radio-group: Space chooses, Enter neither chooses nor sends", async ({ page }) => {
  await page.goto(gallery);
  const day = radio(page, "Day pass");
  await day.focus();
  await page.keyboard.press("Enter");
  await expect(day).not.toBeChecked();
  await expect(examples(page).getByText("Pick a pass.")).toBeHidden();
  await page.keyboard.press(" ");
  await chosen(day);
  await page.keyboard.press("Enter");
  await expect(examples(page).getByText(/^Joined/)).toHaveCount(0);
});

test("radio-group: a required group says what is missing, takes focus, then sends", async ({ page }) => {
  await page.goto(gallery);
  const join = page.getByRole("button", { name: "Join the club" });
  const pass = group(page, "Membership");
  const season = radio(pass, "Season");
  await expect(pass).toHaveAttribute("aria-required", "true");
  expect(await description(season)).toEqual(["Any day until the floods."]);

  await join.click();
  await expect(radio(pass, "Day pass")).toBeFocused();
  await expect(pass).toHaveAttribute("aria-invalid", "true");
  expect(await description(pass)).toEqual(["Pick a pass."]);

  await examples(page).getByText("Season", { exact: true }).click();
  await expect(season).toBeChecked();
  await expect(pass).not.toHaveAttribute("aria-invalid");
  await join.click();
  await expect(examples(page).getByText("Joined: Season")).toBeVisible();
});

test("radio-group: a controlled group is followed", async ({ page }) => {
  await page.goto(gallery);
  await radio(page, "By mule").focus();
  await page.keyboard.press("ArrowDown");
  await chosen(radio(page, "By balloon"));
  await expect(examples(page).getByText("One day, if the wind agrees.")).toBeVisible();
});

test("radio-group: a Field.Label names a group in a row, and your own mark is placed", async ({ page }) => {
  await page.goto(gallery);
  const lamp = group(page, "Lamp colour");
  await radio(lamp, "Amber").focus();
  await page.keyboard.press("ArrowRight");
  await chosen(radio(lamp, "Teal"));
  await page.keyboard.press("ArrowDown");
  await chosen(radio(lamp, "Violet"));

  const mark = group(page, "Helmet size").locator('[data-part="radio-group-indicator"]');
  await expect(mark).toHaveCount(1);
  await expect(mark.locator("svg")).toBeVisible();
});

test("radio-group: a disabled Fieldset around the Field disables the group", async ({ page }) => {
  await page.goto(gallery);
  const news = group(page, "Newsletter");
  const guest = page.getByRole("checkbox", { name: "Visit as a guest" });
  await guest.check();
  await expect(news).toHaveAttribute("aria-disabled", "true");
  for (const name of ["Weekly", "Monthly"]) await expect(radio(news, name)).toBeDisabled();
  await radio(news, "Weekly").click({ force: true });
  await expect(radio(news, "Monthly")).toBeChecked();
  await guest.focus();
  await page.keyboard.press("Tab");
  await expect(news.locator(":focus")).toHaveCount(0);
});

test("radio-group: right to left, the arrows turn around", async ({ page }) => {
  await page.goto(gallery);
  const [small, middle, large] = [radio(page, "صغيرة"), radio(page, "وسط"), radio(page, "كبيرة")];
  const x = async (control: Locator) => (await control.boundingBox())?.x ?? 0;
  expect(await x(small)).toBeGreaterThan(await x(middle));

  await small.focus();
  for (const [key, to] of [
    ["ArrowLeft", middle],
    ["ArrowLeft", large],
    ["ArrowLeft", small],
    ["ArrowRight", large],
    ["ArrowDown", small],
    ["ArrowUp", large],
  ] as const) {
    await page.keyboard.press(key);
    await chosen(to);
  }
});

test("radio-group: the states are what they say", async ({ page }) => {
  await page.goto(gallery);

  // a disabled choice is passed over
  await expect(radio(page, "Noon")).toBeDisabled();
  await radio(page, "Dawn").focus();
  await page.keyboard.press("ArrowDown");
  await chosen(radio(page, "Dusk"));

  // read only: focus moves, the choice stays
  await radio(page, "South").focus();
  await page.keyboard.press("ArrowDown");
  await expect(radio(page, "North")).toBeFocused();
  await page.keyboard.press(" ");
  await radio(page, "North").click({ force: true });
  await expect(radio(page, "South")).toBeChecked();
  await expect(group(page, "Already decided")).toHaveAttribute("aria-readonly", "true");

  // disabled: out of the tab order
  const closed = group(page, "Closed for winter");
  await expect(closed).toHaveAttribute("aria-disabled", "true");
  for (const name of ["Upper hall", "Lower hall"]) await expect(radio(closed, name)).toHaveAttribute("tabindex", "-1");

  await expect(group(page, "Not quite")).toHaveAttribute("aria-invalid", "true");
  expect(await description(group(page, "Not quite"))).toEqual(["Something is off."]);
});

test("radio-group: the playground ties a rope, and changes its layers", async ({ page }) => {
  await page.goto(gallery);
  const stage = page.locator(".radio-stage");
  const rope = stage.locator(".radio-shaft span");
  const toggle = (name: string) => page.getByRole("switch", { name });
  const code = page.getByRole("region", { name: "Code for the playground" });
  const pack = page.getByRole("button", { name: "Pack the bag" });

  await pack.click();
  await expect(radio(stage, "10 metres")).toBeFocused();
  await expect(group(page, "Rope")).toHaveAttribute("aria-invalid", "true");
  await radio(stage, "30 metres").click();
  await expect(rope).toHaveAttribute("data-tied");
  await pack.click();
  await expect(stage.locator("output")).toHaveText("Packed: 30 metres");

  await toggle("Own mark").check();
  await expect(radio(stage, "30 metres").locator("svg")).toBeVisible();
  await expect(code).toContainText("indicator={<CheckIcon />}");
  await toggle("In a row").check();
  const top = async (locator: Locator) => (await locator.boundingBox())?.y ?? 0;
  expect(await top(radio(stage, "10 metres"))).toBe(await top(radio(stage, "30 metres")));
  expect(await top(stage.getByText("Rope", { exact: true }))).toBeLessThan(await top(radio(stage, "10 metres")));
  await toggle("Right to left").check();
  await radio(stage, "30 metres").focus();
  await page.keyboard.press("ArrowLeft");
  await chosen(radio(stage, "60 metres"));
  await expect(code).toContainText("<DirectionProvider");
  await toggle("Read only").check();
  await expect(group(page, "Rope")).toHaveAttribute("aria-readonly", "true");
  await toggle("Disabled").check();
  await expect(radio(stage, "10 metres")).toBeDisabled();
  await toggle("Surface").uncheck();
  await expect(radio(stage, "10 metres")).toHaveAttribute("data-bare");
  await expect(code).not.toContainText("radio-group.css");
});

test("radio-group: the anatomy's specimen drives its layers", async ({ page }) => {
  await page.goto(gallery);
  const specimen = group(page, "Specimen lamp");
  const surface = page.locator(".exploder-world [data-radio]");
  await radio(specimen, "Candle").click();
  await expect(surface.nth(1)).toHaveAttribute("data-checked");
  await expect(surface.nth(0)).not.toHaveAttribute("data-checked");
});

test.describe("touch", () => {
  test.use({ hasTouch: true });

  test("radio-group: a tap on a label or a circle chooses, but not a disabled one", async ({ page }) => {
    await page.goto(gallery);
    await examples(page).getByText("Lifetime", { exact: true }).tap();
    await expect(radio(page, "Lifetime")).toBeChecked();
    await radio(page, "Season").tap();
    await expect(radio(page, "Season")).toBeChecked();
    // forced: a tap would otherwise wait for it to be enabled
    await examples(page).getByText("Noon", { exact: true }).tap({ force: true });
    await expect(radio(page, "Noon")).not.toBeChecked();
    await expect(radio(page, "Dawn")).toBeChecked();
  });
});
