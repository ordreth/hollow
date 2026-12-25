import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/accordion";

standStill();
pageChecks(path);

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const press = (target: Locator, hasTouch: boolean | undefined) => (hasTouch ? target.tap() : target.click());
const examples = (page: Page) => page.locator("#examples");
const playground = (page: Page) => page.locator("#playground");
const expanded = (page: Page, names: string[]) =>
  Promise.all(names.map((name) => button(page, name).getAttribute("aria-expanded")));
const questions = ["How cold is it down there?", "What if my lamp dies?", "How long is a first trip?"];

test("accordion: open panels are accessible, light and dark", async ({ page }) => {
  await page.goto(path);
  for (const name of ["What if my lamp dies?", "Rope bag 3 things", "Lamps of today", "Unfold the route", "Blue tape"])
    await button(page, name).click();
  await button(page, "Open to all").click();
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    expect(await serious(new AxeBuilder({ page }).include("#examples"))).toEqual([]);
  }
});

test("accordion: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const north = button(page, "North passage");
  const south = button(page, "South passage");

  await north.focus();
  await page.keyboard.press("Enter");
  await expect(north).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press(" ");
  await expect(north).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press(" ");
  await expect(north).toHaveAttribute("aria-expanded", "true");

  await page.keyboard.press("Tab");
  await expect(south).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(north).toBeFocused();
  // no arrows of its own: each trigger is a stop for Tab, as the pattern now asks
  await page.keyboard.press("ArrowDown");
  await expect(north).toBeFocused();
});

test("accordion: a panel is a region named by its trigger", async ({ page, hasTouch }) => {
  await page.goto(path);
  const cold = button(page, "How cold is it down there?");
  const panel = page.getByRole("region", { name: "How cold is it down there?" });
  await expect(panel).toContainText("Eight degrees");
  expect(await cold.getAttribute("aria-controls")).toBe(await panel.getAttribute("id"));
  await expect(examples(page).getByRole("heading", { level: 3, name: "How cold is it down there?" })).toBeVisible();
  await press(cold, hasTouch);
  await expect(panel).toHaveCount(0);
  await expect(cold).not.toHaveAttribute("aria-controls");
});

test("accordion: one at a time", async ({ page, hasTouch }) => {
  await page.goto(path);
  expect(await expanded(page, questions)).toEqual(["true", "false", "false"]);
  await press(button(page, "What if my lamp dies?"), hasTouch);
  expect(await expanded(page, questions)).toEqual(["false", "true", "false"]);
  await press(button(page, "What if my lamp dies?"), hasTouch);
  expect(await expanded(page, questions)).toEqual(["false", "false", "false"]);
});

test("accordion: many at once", async ({ page, hasTouch }) => {
  await page.goto(path);
  const bags = ["Rope bag 3 things", "Light bag 3 things", "Food bag 3 things"];
  for (const name of bags) await press(button(page, name), hasTouch);
  expect(await expanded(page, bags)).toEqual(["true", "true", "true"]);
  await expect(page.getByText("Sixty metres of rope")).toBeVisible();
});

test("accordion: a shut panel stays for the browser to find, and a match opens it", async ({ page }) => {
  await page.goto(path);
  const old = examples(page).locator('[data-part="accordion-panel"]', { hasText: "carbide" });
  await expect(old).toHaveAttribute("hidden", "until-found");
  // what the browser sends when find-in-page lands in it
  await old.dispatchEvent("beforematch");
  await expect(button(page, "Lamps of the old days")).toHaveAttribute("aria-expanded", "true");
  await expect(old).toBeVisible();
});

test("accordion: held by the page, with its own heading level", async ({ page, hasTouch }) => {
  await page.goto(path);
  const stages = ["Entrance series", "Great rift", "Streamway"];
  await press(button(page, "Unfold the route"), hasTouch);
  expect(await expanded(page, stages)).toEqual(["true", "true", "true"]);
  await expect(examples(page).getByText("3 of 3 open")).toBeVisible();
  await press(button(page, "Great rift"), hasTouch);
  await expect(examples(page).getByText("2 of 3 open")).toBeVisible();
  await press(button(page, "Fold the route"), hasTouch);
  expect(await expanded(page, stages)).toEqual(["false", "false", "false"]);
  await expect(examples(page).getByRole("heading", { level: 4, name: "Great rift" })).toBeVisible();
});

test("accordion: the drawn chevron turns over, and a plus of your own becomes a cross", async ({ page }) => {
  await page.goto(path);
  const sign = (name: string) => button(page, name).locator('[data-part="accordion-icon"]');
  await expect(sign("Open to all")).toHaveCSS("rotate", "none");
  await button(page, "Open to all").click();
  await expect(sign("Open to all")).toHaveCSS("rotate", "180deg");
  await expect(sign("Blue tape").locator("svg")).toBeVisible();
  await button(page, "Blue tape").click();
  await expect(sign("Blue tape")).toHaveCSS("rotate", "45deg");
});

test("accordion: what is out of use stays as it is", async ({ page }) => {
  await page.goto(path);
  for (const [name, state] of [
    ["Flooded until spring", "false"],
    ["Bats asleep", "true"],
    ["Winter permits", "false"],
  ] as const) {
    const target = button(page, name);
    await expect(target).toBeDisabled();
    await target.click({ force: true });
    await expect(target, name).toHaveAttribute("aria-expanded", state);
  }
  await expect(page.getByText("The whole gallery is shut from November.")).toBeVisible();
});

test("accordion: the playground changes rules and layers", async ({ page }) => {
  await page.goto(path);
  const coral = button(page, "Fossil coral");
  const flint = button(page, "Flint blade");
  const open = playground(page).locator("output");
  const toggle = (name: string) => page.getByRole("switch", { name, exact: true });

  await coral.click();
  await flint.click();
  await expect(open).toHaveText("Open: Flint blade");
  await toggle("Multiple").click();
  await coral.click();
  await expect(open).toHaveText("Open: Flint blade, Fossil coral");

  await toggle("Last one disabled").click();
  await expect(flint).toBeDisabled();
  await expect(coral).toBeEnabled();
  await toggle("Disabled").click();
  await expect(coral).toBeDisabled();
  await toggle("Disabled").click();

  await toggle("Surface").click();
  await expect(coral).not.toHaveCSS("min-height", "44px");
  await toggle("Surface").click();
  await expect(coral).toHaveCSS("min-height", "44px");

  await toggle("Find in page").click();
  await coral.click();
  await expect(playground(page).locator('[hidden="until-found"]')).toHaveCount(2);

  await page.getByRole("combobox", { name: "Heading" }).click();
  await page.getByRole("option", { name: "h2", exact: true }).click();
  await expect(playground(page).getByRole("heading", { level: 2, name: "Cave pearl" })).toBeVisible();
});

test.describe("by finger", () => {
  test.use({ hasTouch: true });

  test("accordion: a tap anywhere on the row opens it", async ({ page }) => {
    await page.goto(path);
    const long = button(page, "How long is a first trip?");
    await long.scrollIntoViewIfNeeded();
    const at = await long.boundingBox();
    await page.touchscreen.tap((at?.x ?? 0) + (at?.width ?? 0) - 6, (at?.y ?? 0) + (at?.height ?? 0) / 2);
    await expect(long).toHaveAttribute("aria-expanded", "true");
  });
});

test("accordion: the anatomy follows its specimen", async ({ page }) => {
  await page.goto(path);
  const layers = page.locator("#anatomy .exploder-stage");
  await expect(layers).toContainText('aria-expanded="true"');
  await button(page, "Second drawer").click();
  await expect(layers).toContainText('aria-expanded="false"');
  await expect(layers).toContainText("A tooth, much too large.");
});
