import { expect, type Page, test } from "@playwright/test";
import { app, appWithoutProvider, nodeCount, violations } from "../shared";

const region = (page: Page, name: string) => page.getByRole("region", { name, exact: true });
const root = (page: Page, name: string) => region(page, name).locator("..");
const thumb = (page: Page, name: string) => root(page, name).locator('[data-part="scroll-area-thumb"]').first();

test.describe("style", () => {
  test("scroll area: has its looks, takes the tokens, and lets the app's classes win", async ({ page }) => {
    await page.goto(app("&app=accent"));
    const bar = root(page, "ScrollArea plain").locator('[data-part="scroll-area-scrollbar"]').first();
    await expect(bar).toHaveCSS("width", "10px");
    await expect(thumb(page, "ScrollArea plain")).toHaveCSS("border-radius", "16px");
    await expect(thumb(page, "ScrollArea plain")).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(region(page, "ScrollArea plain")).toHaveCSS("scrollbar-width", "none");
    await region(page, "ScrollArea plain").focus();
    await expect(region(page, "ScrollArea plain")).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    await expect(thumb(page, "ScrollArea styled")).toHaveCSS("border-radius", "0px");
  });

  test("scroll area: what is too wide scrolls inside, and the screen does not", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    const broad = region(page, "ScrollArea broad");
    expect(await broad.evaluate((element) => element.scrollWidth - element.clientWidth)).toBeGreaterThan(0);
    const box = await root(page, "ScrollArea broad").boundingBox();
    expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(320);
  });

  test("scroll area: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await expect(thumb(page, "ScrollArea plain")).toHaveCSS("transition-property", "none");
  });
});

const use = (page: Page) => async () => {
  const plain = region(page, "ScrollArea plain");
  await plain.press("End");
  await expect.poll(() => plain.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
};
const baseStyles = (page: Page) =>
  page.evaluate(() => [...document.querySelectorAll("style")].filter((s) => s.textContent?.includes("base-ui")).length);

test.describe("security", () => {
  test("scroll area: works under default-src 'self' with the style element turned off", async ({ page }) => {
    expect(await violations(page, app(), use(page))).toEqual({ outside: [], violation: null });
    expect(await baseStyles(page)).toBe(0);
  });

  test("scroll area: without a CSPProvider the policy refuses that element, and nothing shows it", async ({ page }) => {
    const found = await violations(page, appWithoutProvider, use(page));
    expect(found.violation).toContain("style-src");
    await expect(region(page, "ScrollArea plain")).toHaveCSS("scrollbar-width", "none");
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("scroll area: 5000 lines arrive and scroll quickly", async ({ page }) => {
    await page.goto(app());
    let start = Date.now();
    await page.getByRole("button", { name: "ScrollArea crowd" }).click();
    const crowded = region(page, "ScrollArea crowded");
    await expect(thumb(page, "ScrollArea crowded")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    start = Date.now();
    await crowded.press("End");
    await expect(page.getByText("ScrollArea no. 4999", { exact: true })).toBeInViewport();
    expect(Date.now() - start).toBeLessThan(2000);
  });

  test("scroll area: scrolling up and down adds no nodes", async ({ page }) => {
    await page.goto(app());
    const cycle = async () => {
      const plain = region(page, "ScrollArea plain");
      await plain.press("End");
      await expect(root(page, "ScrollArea plain")).toHaveAttribute("data-overflow-y-start", "");
      await plain.press("Home");
      await expect(root(page, "ScrollArea plain")).not.toHaveAttribute("data-overflow-y-start", "");
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
