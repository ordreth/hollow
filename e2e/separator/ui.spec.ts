import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/separator";

standStill();
pageChecks(path);

const flag = (page: Page, name: string) => page.getByRole("switch", { name, exact: true });
const pick = async (page: Page, choice: string, option: string) => {
  await page.getByRole("combobox", { name: choice, exact: true }).click();
  await page.getByRole("option", { name: option, exact: true }).click();
};

test("separator: lying and upright, each says which and is drawn so", async ({ page }) => {
  await page.goto(path);
  const lines = page.locator("#examples").getByRole("separator");
  // one and two, one, two: the decorative one is not read
  await expect(lines).toHaveCount(6);
  await expect(page.locator('#examples [data-part="separator-root"]')).toHaveCount(7);

  const lying = lines.first();
  await expect(lying).toHaveAttribute("aria-orientation", "horizontal");
  await expect(lying).toHaveCSS("height", "1px");
  await expect(lying).toHaveCSS("width", "288px");
  const upright = lines.nth(1);
  await expect(upright).toHaveAttribute("aria-orientation", "vertical");
  await expect(upright).toHaveCSS("width", "1px");
  expect((await upright.boundingBox())?.height).toBeGreaterThanOrEqual(20);

  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    expect(await serious(new AxeBuilder({ page }).include("#examples").include("#playground"))).toEqual([]);
  }
});

test("separator: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const dig = page.getByRole("button", { name: "Dig on", exact: true });
  const back = page.getByRole("button", { name: "Turn back", exact: true });
  await dig.focus();
  await page.keyboard.press("Tab");
  await expect(back).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dig).toBeFocused();
});

test("separator: the app's style dresses it", async ({ page }) => {
  await page.goto(path);
  const lines = page.locator('#examples [data-part="separator-root"]');
  await expect(lines.nth(4)).toHaveCSS("border-top-style", "dashed");
  await expect(lines.nth(5)).toHaveCSS("border-top-width", "4px");
  await expect(lines.nth(6)).toHaveAttribute("aria-hidden", "true");
});

test("separator: the playground turns, dresses and hides it", async ({ page }) => {
  await page.goto(path);
  const line = page.locator('#playground .stage [data-part="separator-root"]');
  const code = page.locator("#playground pre");

  await pick(page, "Orientation", "vertical");
  await expect(line).toHaveAttribute("aria-orientation", "vertical");
  await expect(line).toHaveCSS("width", "1px");
  await pick(page, "Line", "dashed");
  await pick(page, "Thickness", "4px");
  await expect(line).toHaveCSS("border-left-style", "dashed");
  await expect(line).toHaveCSS("border-left-width", "4px");
  await expect(code).toContainText('borderInlineStartWidth: "4px"');

  await flag(page, "Only decoration").click();
  await expect(line).toHaveAttribute("aria-hidden", "true");
  await flag(page, "Surface").click();
  await expect(line).toHaveCSS("border-left-width", "0px");
});

test("separator: the anatomy follows its specimen", async ({ page, hasTouch }) => {
  await page.goto(path);
  const layers = page.locator("#anatomy .exploder-stage");
  await expect(layers).toContainText('aria-orientation="horizontal"');
  const upright = page.getByRole("button", { name: "Upright specimen", exact: true });
  await (hasTouch ? upright.tap() : upright.click());
  await expect(layers).toContainText('aria-orientation="vertical"');
});
