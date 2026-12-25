import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { combobox, option, pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/meter";

standStill();
pageChecks(path);

const meter = (page: Page, name: string) => page.getByRole("meter", { name, exact: true });
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const part = (root: Locator, name: string) => root.locator(`[data-part="meter-${name}"]`);

test("meter: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const reserve = meter(page, "Reserve");
  const drain = button(page, "Drain");
  const fill = button(page, "Fill");
  await drain.focus();
  await page.keyboard.press("Tab");
  await expect(fill).toBeFocused();
  // back over the two buttons: the meter is not a stop
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(drain).not.toBeFocused();
  await expect(reserve).not.toBeFocused();
  await fill.press("Enter");
  await expect(reserve).toHaveAttribute("aria-valuenow", "60");
  await drain.press("Space");
  await expect(reserve).toHaveAttribute("aria-valuenow", "50");
});

test("meter: the examples say what they show", async ({ page }) => {
  await page.goto(path);
  const storage = meter(page, "Storage used");
  await expect(storage).toHaveAttribute("aria-valuetext", "64%");
  await expect(part(storage, "value")).toHaveText("64%");
  await expect(meter(page, "Memory in use")).toHaveAttribute("aria-valuetext", "48 GB");
  await expect(meter(page, "Cellar temperature")).toHaveAttribute("aria-valuetext", "8°C");
  await expect(meter(page, "Cellar temperature")).toHaveAttribute("aria-valuemin", "-10");

  await expect(meter(page, "Water tank")).toHaveAttribute("aria-valuetext", "76%");
  const battery = meter(page, "Phone battery");
  await expect(battery).toHaveAttribute("aria-valuetext", "12%, low");
  await expect(part(battery, "value")).toHaveText("12%, low");

  await expect(meter(page, "Empty")).toHaveAttribute("aria-valuenow", "0");
  await expect(meter(page, "Full")).toHaveAttribute("aria-valuenow", "100");
  await expect(meter(page, "Over the top")).toHaveAttribute("aria-valuetext", "100%");
  await expect(meter(page, "Without a label")).toHaveAttribute("aria-valuenow", "35");
  await expect(meter(page, "البطارية")).toHaveAttribute("aria-valuenow", "30");
});

test("meter: it follows what is typed", async ({ page }) => {
  await page.goto(path);
  const room = meter(page, "Room used");
  await page.getByRole("textbox", { name: "Message" }).fill("Lost the rope.");
  await expect(room).toHaveAttribute("aria-valuetext", "14 of 120");
  await expect(part(room, "value")).toHaveText("14 of 120");
});

test("meter: the playground measures, warns and turns around", async ({ page }) => {
  await page.goto(path);
  const stage = page.locator(".meter-stage");
  const code = page.getByRole("region", { name: "Code for the playground" });
  const toggle = (name: string) => page.getByRole("switch", { name, exact: true });
  const reading = meter(page, "Reading");
  const amount = page.getByRole("slider", { name: "Amount", exact: true });

  await combobox(page, "Scale").press("Enter");
  await option(page, "gigabytes").click();
  await expect(reading).toHaveAttribute("aria-valuetext", "38 GB");
  await expect(code).toContainText("max={64}");

  await amount.press("End");
  await expect(reading).toHaveAttribute("aria-valuetext", "64 GB, high");
  await expect(code).toContainText("var(--ui-danger)");
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    expect(await serious(new AxeBuilder({ page }).include("#playground"))).toEqual([]);
  }
  await toggle("Warn when high").uncheck();
  await expect(reading).toHaveAttribute("aria-valuetext", "64 GB");
  await expect(code).not.toContainText("var(--ui-danger)");

  await toggle("Label").uncheck();
  await expect(reading).toHaveAttribute("aria-label", "Reading");
  await toggle("Value").uncheck();
  await expect(part(stage, "value")).toHaveCount(0);
  await toggle("Right to left").check();
  await expect(code).toContainText('<div dir="rtl">');
  await toggle("Surface").uncheck();
  await expect(part(stage, "track")).toHaveAttribute("data-bare");
  await expect(code).not.toContainText("meter.css");
});

test("meter: the anatomy's specimen drives its layers", async ({ page }) => {
  await page.goto(path);
  await page.getByRole("slider", { name: "Specimen level", exact: true }).press("End");
  await expect(meter(page, "Specimen")).toHaveAttribute("aria-valuenow", "100");
  await expect(page.locator('.exploder-world [data-part="meter-value"]')).toHaveText("100%");
  await expect(page.locator(".exploder-world .aria")).toContainText('aria-valuenow="100"');
});

test.describe("touch", () => {
  test.use({ hasTouch: true });

  test("meter: a tap on it changes nothing, a tap on a button beside it does", async ({ page }) => {
    await page.goto(path);
    const reserve = meter(page, "Reserve");
    await part(reserve, "track").tap();
    await expect(reserve).toHaveAttribute("aria-valuenow", "50");
    await button(page, "Fill").tap();
    await expect(reserve).toHaveAttribute("aria-valuenow", "60");
  });
});
