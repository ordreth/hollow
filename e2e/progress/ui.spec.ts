import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { combobox, option, pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/progress";

standStill();
pageChecks(path);

const bar = (page: Page, name: string) => page.getByRole("progressbar", { name, exact: true });
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const part = (root: Locator, name: string) => root.locator(`[data-part="progress-${name}"]`);

test("progress: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const charge = bar(page, "Charge");
  const less = button(page, "Less charge");
  const more = button(page, "More charge");
  await less.focus();
  await page.keyboard.press("Tab");
  await expect(more).toBeFocused();
  // back over the two buttons: the bar is not a stop
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(less).not.toBeFocused();
  await expect(charge).not.toBeFocused();
  await more.press("Enter");
  await expect(charge).toHaveAttribute("aria-valuenow", "60");
  await less.press("Space");
  await expect(charge).toHaveAttribute("aria-valuenow", "50");
});

test("progress: the examples say what they show", async ({ page }) => {
  await page.goto(path);
  const maps = bar(page, "Downloading maps");
  await expect(maps).toHaveAttribute("aria-valuetext", "40%");
  await expect(part(maps, "value")).toHaveText("40%");

  const search = bar(page, "Looking for the ship");
  await expect(search).toHaveAttribute("aria-valuetext", "Still looking");
  await expect(search).not.toHaveAttribute("aria-valuenow");
  await expect(search).toHaveAttribute("data-indeterminate");

  await expect(bar(page, "Files copied")).toHaveAttribute("aria-valuetext", "3 of 8 files");
  await expect(part(bar(page, "Files copied"), "value")).toHaveText("3 of 8");
  await expect(bar(page, "Photos sent")).toHaveAttribute("aria-valuetext", "340 MB");

  await expect(bar(page, "Not started")).toHaveAttribute("aria-valuenow", "0");
  await expect(bar(page, "Finished")).toHaveAttribute("data-complete");
  await expect(bar(page, "Not known")).toHaveAttribute("aria-valuetext", "indeterminate progress");
  await expect(bar(page, "Without a label")).toHaveAttribute("aria-valuenow", "60");
  await expect(bar(page, "التنزيل")).toHaveAttribute("aria-valuenow", "30");
});

test("progress: an upload fills the bar and then says it is over", async ({ page }) => {
  await page.goto(path);
  const log = bar(page, "Expedition log");
  const upload = button(page, "Upload the log");
  await upload.click();
  await expect(upload).toBeFocused();
  await expect(upload).toHaveAttribute("aria-disabled", "true");
  await expect(log).toHaveAttribute("data-complete", "", { timeout: 10_000 });
  await expect(page.getByRole("status").filter({ hasText: "The log is uploaded." })).toBeVisible();
  await expect(upload).toBeEnabled();
});

test("progress: the playground counts, forgets and turns around", async ({ page }) => {
  await page.goto(path);
  const stage = page.locator(".progress-stage");
  const code = page.getByRole("region", { name: "Code for the playground" });
  const toggle = (name: string) => page.getByRole("switch", { name, exact: true });
  const cargo = bar(page, "Cargo");

  await combobox(page, "Counts in").press("Enter");
  await option(page, "files").click();
  await expect(cargo).toHaveAttribute("aria-valuetext", "18");
  await expect(code).toContainText("max={40}");
  await page.getByRole("slider", { name: "Done", exact: true }).press("End");
  await expect(cargo).toHaveAttribute("data-complete");

  await button(page, "Load it all").click();
  await expect(cargo).toHaveAttribute("data-complete", "", { timeout: 10_000 });

  await toggle("Not known").check();
  await expect(cargo).toHaveAttribute("data-indeterminate");
  await expect(code).toContainText("value={null}");
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    expect(await serious(new AxeBuilder({ page }).include("#playground"))).toEqual([]);
  }

  await toggle("Label").uncheck();
  await expect(cargo).toHaveAttribute("aria-label", "Cargo");
  await expect(code).toContainText('aria-label="Cargo"');
  await toggle("Value").uncheck();
  await expect(part(stage, "value")).toHaveCount(0);
  await toggle("Right to left").check();
  await expect(code).toContainText('<div dir="rtl">');
  await toggle("Surface").uncheck();
  await expect(part(stage, "track")).toHaveAttribute("data-bare");
  await expect(code).not.toContainText("progress.css");
});

test("progress: the anatomy's specimen drives its layers", async ({ page }) => {
  await page.goto(path);
  await page.getByRole("slider", { name: "Specimen done", exact: true }).press("End");
  await expect(bar(page, "Specimen")).toHaveAttribute("aria-valuenow", "100");
  await expect(page.locator('.exploder-world [data-part="progress-value"]')).toHaveText("100%");
  await expect(page.locator(".exploder-world .aria")).toContainText('aria-valuenow="100"');
});

test.describe("touch", () => {
  test.use({ hasTouch: true });

  test("progress: a tap on the bar changes nothing, a tap on a button beside it does", async ({ page }) => {
    await page.goto(path);
    const charge = bar(page, "Charge");
    await part(charge, "track").tap();
    await expect(charge).toHaveAttribute("aria-valuenow", "50");
    await button(page, "More charge").tap();
    await expect(charge).toHaveAttribute("aria-valuenow", "60");
  });
});
