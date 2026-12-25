import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/toggle";

standStill();
pageChecks(path);

const control = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const flag = (page: Page, name: string) => page.getByRole("switch", { name, exact: true });
const press = (target: Locator, hasTouch: boolean | undefined) => (hasTouch ? target.tap() : target.click());
const examples = (page: Page) => page.locator("#examples");
const down = (target: Locator) => expect(target).toHaveAttribute("aria-pressed", "true");
const up = (target: Locator) => expect(target).toHaveAttribute("aria-pressed", "false");

test("toggle: pressed ones are accessible, light and dark", async ({ page }) => {
  await page.goto(path);
  for (const name of ["Favourite cave", "Signal flare", "Mute the radio", "Beacon", "Chalk marks"])
    await control(page, name).click();
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    expect(await serious(new AxeBuilder({ page }).include("#examples").include("#playground"))).toEqual([]);
  }
});

test("toggle: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const chalk = control(page, "Chalk marks");
  const log = control(page, "Rope log");
  const output = page.locator(".keyboard output");

  await chalk.press(" ");
  await down(chalk);
  await page.keyboard.press(" ");
  await up(chalk);
  await page.keyboard.press("Enter");
  await down(chalk);
  await expect(output).toHaveText("Held: chalk.");

  await page.keyboard.press("Tab");
  await expect(log).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(chalk).toBeFocused();
});

test("toggle: it stays down until it is pressed again", async ({ page, hasTouch }) => {
  await page.goto(path);
  await down(control(page, "Pin the route"));
  for (const name of ["Favourite cave", "Signal flare"]) {
    const target = control(page, name);
    await up(target);
    await press(target, hasTouch);
    await down(target);
    // the gallery's accent
    await expect(target).toHaveCSS("border-top-color", "rgb(43, 69, 255)");
    await press(target, hasTouch);
    await up(target);
  }
  await expect(control(page, "Signal flare")).toHaveCSS("width", "56px");
});

test("toggle: the sign changes and the name does not", async ({ page, hasTouch }) => {
  await page.goto(path);
  const mute = control(page, "Mute the radio");
  const output = examples(page).getByText(/^Radio/);

  await expect(mute.locator("svg.lucide-volume-2")).toBeVisible();
  await press(mute, hasTouch);
  await down(mute);
  await expect(mute.locator("svg.lucide-volume-x")).toBeVisible();
  await expect(output).toHaveText("Radio muted.");
  await press(mute, hasTouch);
  await up(mute);
  await expect(output).toHaveText("Radio on.");
});

test("toggle: every state is as it says, and only the live ones turn", async ({ page }) => {
  await page.goto(path);
  await up(control(page, "Up"));
  await down(control(page, "Down"));
  for (const name of ["Jammed", "Jammed down", "Closed shaft"]) {
    const target = control(page, name);
    await expect(target).toBeDisabled();
    await expect(target).toHaveCSS("opacity", "0.5");
    const before = await target.getAttribute("aria-pressed");
    // forced: Playwright waits for a disabled control
    await target.click({ force: true });
    await expect(target).toHaveAttribute("aria-pressed", before ?? "");
  }
});

test("toggle: the playground changes rules and layers", async ({ page }) => {
  await page.goto(path);
  const beacon = control(page, "Beacon");
  const code = page.locator("#playground pre");

  await beacon.click();
  await down(beacon);
  await expect(beacon.locator("svg.lucide-lightbulb")).toBeVisible();

  await flag(page, "Call off changes").click();
  await beacon.click();
  await down(beacon);
  await expect(code).toContainText("details.cancel()");
  await flag(page, "Call off changes").click();

  await flag(page, "Sign only").click();
  await expect(beacon).toHaveText("");
  await expect(code).toContainText('aria-label="Beacon"');

  await flag(page, "Surface").click();
  await expect(beacon).toHaveCSS("border-top-left-radius", "0px");
  await flag(page, "Surface").click();
  await flag(page, "Disabled").click();
  await expect(beacon).toBeDisabled();
});

test.describe("by finger", () => {
  test.use({ hasTouch: true });

  test("toggle: a tap presses it and a second releases it", async ({ page }) => {
    await page.goto(path);
    const star = control(page, "Favourite cave");
    await star.tap();
    await down(star);
    await star.tap();
    await up(star);
  });
});

test("toggle: the anatomy follows its specimen", async ({ page }) => {
  await page.goto(path);
  const layers = page.locator("#anatomy .exploder-stage");
  await expect(layers).toContainText('aria-pressed="true"');
  await control(page, "Specimen toggle").click();
  await expect(layers).toContainText('aria-pressed="false"');
});
