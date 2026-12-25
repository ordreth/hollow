import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/collapsible";

standStill();
pageChecks(path);

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const press = (target: Locator, hasTouch: boolean | undefined) => (hasTouch ? target.tap() : target.click());
const examples = (page: Page) => page.locator("#examples");
const playground = (page: Page) => page.locator("#playground");

test("collapsible: open ones are accessible, light and dark", async ({ page }) => {
  await page.goto(path);
  for (const name of ["Older entries", "Safety briefing", "Words for what grows here", "Where is it?"])
    await button(page, name).click();
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    expect(await serious(new AxeBuilder({ page }).include("#examples"))).toEqual([]);
  }
});

test("collapsible: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const stone = button(page, "Lift the stone");
  const found = page.getByText("A very surprised woodlouse.");

  await stone.focus();
  await page.keyboard.press("Enter");
  await expect(found).toBeVisible();
  await page.keyboard.press(" ");
  await expect(found).toHaveCount(0);
  await page.keyboard.press("Tab");
  await expect(stone).not.toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(stone).toBeFocused();
});

test("collapsible: the trigger says what it shows", async ({ page, hasTouch }) => {
  await page.goto(path);
  const older = button(page, "Older entries");
  await expect(older).toHaveAttribute("aria-expanded", "false");
  await expect(older).not.toHaveAttribute("aria-controls");
  await press(older, hasTouch);
  await expect(older).toHaveAttribute("aria-expanded", "true");
  const panel = page.locator(`[id="${await older.getAttribute("aria-controls")}"]`);
  await expect(panel).toContainText("behind the holly");
  await expect(older.locator('[data-part="collapsible-icon"]')).toHaveCSS("rotate", "180deg");
  await press(older, hasTouch);
  await expect(panel).toHaveCount(0);
});

test("collapsible: held by the page, something inside can shut it", async ({ page, hasTouch }) => {
  await page.goto(path);
  await press(button(page, "Safety briefing"), hasTouch);
  await expect(examples(page).getByText("Being read.")).toBeVisible();
  await press(button(page, "Understood"), hasTouch);
  await expect(examples(page).getByText("Folded away.")).toBeVisible();
  await expect(button(page, "Safety briefing")).toHaveAttribute("aria-expanded", "false");
});

test("collapsible: a shut part stays for the browser to find, and a match opens it", async ({ page }) => {
  await page.goto(path);
  const words = examples(page).locator('[data-part="collapsible-panel"]', { hasText: "helictite" });
  await expect(words).toHaveAttribute("hidden", "until-found");
  // what the browser sends when find-in-page lands in it
  await words.dispatchEvent("beforematch");
  await expect(button(page, "Words for what grows here")).toHaveAttribute("aria-expanded", "true");
  await expect(words).toBeVisible();
});

test("collapsible: rendered as a Button it keeps that look", async ({ page, hasTouch }) => {
  await page.goto(path);
  const where = button(page, "Where is it?");
  await expect(where).toHaveAttribute("data-button", "");
  await expect(where).toHaveAttribute("data-variant", "primary");
  await press(where, hasTouch);
  await expect(page.getByText("past the lime kiln")).toBeVisible();
});

test("collapsible: what is out of use stays as it is, shut or open", async ({ page }) => {
  await page.goto(path);
  for (const [name, state] of [
    ["Lower levels, shut", "false"],
    ["Today's warning, pinned", "true"],
  ] as const) {
    const target = button(page, name);
    await expect(target).toBeDisabled();
    await target.click({ force: true });
    await expect(target, name).toHaveAttribute("aria-expanded", state);
  }
  await expect(page.getByText("Loose rock under the north ledge.")).toBeVisible();
});

test("collapsible: the playground changes rules and layers", async ({ page }) => {
  await page.goto(path);
  const dig = button(page, "Dig down");
  const said = playground(page).locator("output");
  const panel = playground(page).locator('[data-part="collapsible-panel"]');
  const toggle = (name: string) => page.getByRole("switch", { name, exact: true });

  await dig.click();
  await expect(said).toHaveText("The ground is open.");
  await dig.click();
  await expect(panel).toHaveCount(0);
  await toggle("Keep mounted").click();
  await expect(panel).toHaveAttribute("hidden", "");
  await toggle("Find in page").click();
  await expect(panel).toHaveAttribute("hidden", "until-found");

  await toggle("Disabled").click();
  await expect(dig).toBeDisabled();
  await toggle("Disabled").click();
  await toggle("Surface").click();
  await expect(dig).not.toHaveCSS("min-height", "36px");
  await toggle("Surface").click();
  await expect(dig).toHaveCSS("min-height", "36px");
});

test.describe("by finger", () => {
  test.use({ hasTouch: true });

  test("collapsible: a tap opens and shuts", async ({ page }) => {
    await page.goto(path);
    const older = button(page, "Older entries");
    await older.tap();
    await expect(older).toHaveAttribute("aria-expanded", "true");
    await older.tap();
    await expect(older).toHaveAttribute("aria-expanded", "false");
  });
});

test("collapsible: the anatomy follows its specimen", async ({ page }) => {
  await page.goto(path);
  const layers = page.locator("#anatomy .exploder-stage");
  await expect(layers).toContainText('aria-expanded="true"');
  await button(page, "Specimen note").click();
  await expect(layers).toContainText('aria-expanded="false"');
});
