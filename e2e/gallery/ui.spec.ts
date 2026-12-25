import { expect, test } from "@playwright/test";
import { pageChecks, standStill } from "../shared";

const home = "/__ui.html";
const select = "/__ui.html#/select";

standStill();
pageChecks(home);

test("gallery: every component has a page, built or not, and back returns", async ({ page }) => {
  await page.goto(home);
  const nav = page.getByRole("navigation", { name: "Components" });
  await expect(nav).toBeVisible();
  const panel = page.locator(".nav-panel");
  const open = async (group: string) => {
    await nav.getByRole("button", { name: group }).click();
    await expect(panel).toBeVisible();
  };
  const pages: [group: string, name: string, planned: boolean][] = [];
  for (const group of await nav.getByRole("button").allTextContents()) {
    await open(group);
    for (const text of await panel.getByRole("link").locator("> span").allTextContents())
      pages.push([group, text.replace(" (planned)", ""), text.endsWith(" (planned)")]);
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
  }
  expect(pages.length).toBeGreaterThan(1);
  const go = async ([group, name, planned]: (typeof pages)[number]) => {
    await open(group);
    await panel.getByRole("link", { name: planned ? `${name} (planned)` : name, exact: true }).click();
    await expect(panel).toBeHidden();
    await expect(page.getByRole("heading", { level: 1, name, exact: true })).toBeVisible();
    await expect(page.getByText("Not built yet.")).toBeVisible({ visible: planned });
  };
  for (const entry of pages) await go(entry);
  const [first] = pages;
  const last = pages.at(-1)?.[1] ?? "";
  if (first) await go(first);
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1, name: last })).toBeVisible();
});

test("gallery: search goes to a section of another page", async ({ page }) => {
  await page.goto(home);
  await expect(page.locator("h1")).toBeVisible();
  const search = page.getByRole("combobox", { name: "Search" });
  // the heading can be painted before the shortcut is listened for
  await expect(async () => {
    await page.keyboard.press("Control+k");
    await expect(search).toBeVisible({ timeout: 1000 });
  }).toPass();
  await search.fill("keyboard");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 2, name: "Keyboard" })).toBeInViewport();
});

test("gallery: x-ray names the parts", async ({ page }) => {
  await page.goto(select);
  await page.getByRole("button", { name: "X-ray" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-xray");
  // the button still has the focus
  await page.keyboard.press("Shift+X");
  await expect(page.locator("html")).not.toHaveAttribute("data-xray");
});
