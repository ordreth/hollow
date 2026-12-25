import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/pagination";

standStill();
pageChecks(path);

const nav = (page: Page, name: string) => page.getByRole("navigation", { name, exact: true });
const control = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const link = (page: Page, name: string) => page.getByRole("link", { name, exact: true });
const flag = (page: Page, name: string) => page.getByRole("switch", { name, exact: true });
const press = (target: Locator, hasTouch: boolean | undefined) => (hasTouch ? target.tap() : target.click());
const current = (target: Locator) => expect(target).toHaveAttribute("aria-current", "page");
const off = (target: Locator) => expect(target).toHaveAttribute("aria-disabled", "true");
const choose = async (page: Page, label: string, option: string) => {
  await page.getByRole("combobox", { name: label, exact: true }).click();
  await page.getByRole("option", { name: option, exact: true }).click();
};
// presses a key, and says where focus has to be then
const goes = async (page: Page, key: string, target: Locator) => {
  await page.keyboard.press(key);
  await expect(target, `${key} to ${target}`).toBeFocused();
};

test("pagination: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const [one, two, three] = [control(page, "Slide 1"), control(page, "Slide 2"), control(page, "Slide 3")];
  const all = link(page, "All slides");
  await one.focus();
  await goes(page, "Tab", two);
  await goes(page, "Tab", three);
  await page.keyboard.press("Enter");
  await current(three);
  await goes(page, "Shift+Tab", two);
  await page.keyboard.press(" ");
  await current(two);
  await expect(three).not.toHaveAttribute("aria-current");

  await goes(page, "Tab", three);
  await goes(page, "Tab", all);
  const before = await page.evaluate(() => scrollY);
  await page.keyboard.press(" ");
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(before);
  await all.press("Enter");
  await expect(page).toHaveURL(/#\/pagination$/);
});

test("pagination: links keep a real address, and a router's link turns the page", async ({ page, hasTouch }) => {
  await page.goto(path);
  const poems = nav(page, "Tide poems");
  const previous = link(page, "Previous poem");
  await off(previous);
  await expect(previous).not.toHaveAttribute("href");
  await expect(link(page, "Poem 3")).toHaveAttribute("href", "?poem=3#/pagination");
  await expect(poems.getByRole("img", { name: "More pages" })).toHaveCount(1);

  await press(link(page, "Poem 5"), hasTouch);
  await current(link(page, "Poem 5"));
  await expect(page.getByText("Nine pears, and the ladder still in the tree.")).toBeVisible();
  await expect(poems.getByRole("img", { name: "More pages" })).toHaveCount(2);
  await expect(previous).toHaveAttribute("href", "?poem=4#/pagination");
  // the router took the click: the address did not move
  expect(new URL(page.url()).search).toBe("");

  await press(link(page, "Poem 12"), hasTouch);
  await off(link(page, "Next poem"));
  await expect(link(page, "Next poem")).not.toHaveAttribute("href");
});

test("pagination: buttons turn the pages of the app's own list", async ({ page, hasTouch }) => {
  await page.goto(path);
  await off(control(page, "Previous drawer"));
  await press(control(page, "Next drawer"), hasTouch);
  await current(control(page, "Drawer 2"));
  await expect(page.getByText("Showing 7–12 of 56 seeds")).toBeVisible();
  await press(control(page, "Drawer 10"), hasTouch);
  await expect(page.getByText("Showing 55–56 of 56 seeds")).toBeVisible();
  await off(control(page, "Next drawer"));

  await press(control(page, "Later frame"), hasTouch);
  await expect(page.getByText("Frame 2 of 24")).toBeVisible();
});

test("pagination: at the ends a button keeps the focus, a link leaves the Tab order", async ({ page }) => {
  await page.goto(path);
  const onward = control(page, "Onward");
  await onward.focus();
  await page.keyboard.press("Enter");
  await current(control(page, "Knot 4"));
  await off(onward);
  await expect(onward).toBeFocused();
  await page.keyboard.press("Enter");
  await current(control(page, "Knot 4"));

  await expect(link(page, "Newer")).toHaveAttribute("tabindex", "-1");
  await link(page, "Older").focus();
  await goes(page, "Shift+Tab", link(page, "Log 1"));
  await page.keyboard.press("Shift+Tab");
  await expect(link(page, "Newer")).not.toBeFocused();
});

test("pagination: the playground follows its controls, and mirrors right to left", async ({ page, hasTouch }) => {
  await page.goto(path);
  const stage = nav(page, "Pagination");
  const items = stage.getByRole("listitem");
  const next = control(page, "Next page");
  await expect(items).toHaveCount(9);
  await press(next, hasTouch);
  await current(control(page, "Page 9"));
  await expect(page.getByText("Page 9 of 24")).toBeVisible();

  await page.getByRole("slider", { name: /^Pages/ }).fill("5");
  await expect(items).toHaveCount(7);
  await current(control(page, "Page 5"));
  await off(next);
  await page.getByRole("slider", { name: /^Pages/ }).fill("60");
  await choose(page, "Siblings", "2");
  await expect(items).toHaveCount(11);

  const code = page.getByRole("region", { name: "Code for the playground" });
  await choose(page, "Controls", "links");
  await expect(stage.getByRole("button")).toHaveCount(0);
  await expect(link(page, "Previous page")).toBeVisible();
  await expect(code).toContainText("<Pagination.Link");

  await press(flag(page, "Chevrons"), hasTouch);
  await expect(link(page, "Previous page")).toHaveText("Previous");
  await expect(code).not.toContainText("PreviousIcon");
  await press(flag(page, "Chevrons"), hasTouch);

  const chevron = link(page, "Previous page").locator('[data-part="pagination-leading"]');
  await expect(chevron).toHaveCSS("scale", "none");
  const x = async (name: string) => (await link(page, name).boundingBox())?.x ?? 0;
  expect(await x("Previous page")).toBeLessThan(await x("Next page"));
  await press(flag(page, "Right to left"), hasTouch);
  await expect(chevron).toHaveCSS("scale", "-1 1");
  expect(await x("Previous page")).toBeGreaterThan(await x("Next page"));

  await press(flag(page, "Surface"), hasTouch);
  await expect(code).not.toContainText("pagination.css");
  await expect(chevron).toHaveCSS("scale", "none");
});

test("pagination: the anatomy's specimen turns with its layers", async ({ page, hasTouch }) => {
  await page.goto(path);
  await press(control(page, "Sheet after"), hasTouch);
  await current(control(page, "Sheet 2"));
  await press(control(page, "Sheet 9"), hasTouch);
  await off(control(page, "Sheet after"));
});

test("pagination: every state is accessible, light and dark", async ({ page }) => {
  await page.goto(path);
  await control(page, "Page 9").click();
  await link(page, "Poem 12").click();
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    expect(await serious(new AxeBuilder({ page }).include('[data-part="pagination-root"]'))).toEqual([]);
  }
});
