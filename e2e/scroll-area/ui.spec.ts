import { expect, type Page, test } from "@playwright/test";
import { pageChecks, standStill } from "../shared";

const areas = "/__ui.html#/scroll-area";

standStill();
pageChecks(areas);

const region = (page: Page, name: string) => page.getByRole("region", { name, exact: true });
/** The root around the viewport of that name. */
const root = (page: Page, name: string) => region(page, name).locator("..");
const bar = (page: Page, name: string, orientation = "vertical") =>
  root(page, name).locator(`[data-part="scroll-area-scrollbar"][data-orientation="${orientation}"]`);
const top = (page: Page, name: string) => region(page, name).evaluate((element) => element.scrollTop);
const left = (page: Page, name: string) => region(page, name).evaluate((element) => element.scrollLeft);

test("scroll area: the keys do what the gallery says", async ({ page }) => {
  await page.goto(areas);
  const name = "Keyboard practice";
  await region(page, name).focus();
  await page.keyboard.press("ArrowDown");
  await expect.poll(() => top(page, name)).toBeGreaterThan(0);
  await page.keyboard.press("ArrowUp");
  await expect.poll(() => top(page, name)).toBe(0);
  for (const [down, up] of [
    ["PageDown", "PageUp"],
    ["Space", "Shift+Space"],
    ["End", "Home"],
  ] as const) {
    await page.keyboard.press(down);
    await expect.poll(() => top(page, name)).toBeGreaterThan(100);
    await page.keyboard.press(up);
    await expect.poll(() => top(page, name)).toBe(0);
  }

  const wide = "Highest tides by port";
  await region(page, wide).focus();
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => left(page, wide)).toBeGreaterThan(0);
  await page.keyboard.press("ArrowLeft");
  await expect.poll(() => left(page, wide)).toBe(0);
});

test("scroll area: the bars are there for what overflows, and the native ones are not", async ({ page }) => {
  await page.goto(areas);
  await expect(bar(page, "Ship's log")).toBeVisible();
  await expect(bar(page, "Ship's log", "horizontal")).toHaveCount(0);
  await expect(bar(page, "Highest tides by port", "horizontal")).toBeVisible();
  await expect(root(page, "Highest tides by port").locator('[data-part="scroll-area-corner"]')).toHaveCount(1);
  await expect(bar(page, "Signal flags")).toHaveCount(0);
  await expect(region(page, "Ship's log")).toHaveCSS("scrollbar-width", "none");

  // nothing is under a bar
  const [viewport, track] = [
    await region(page, "Ship's log").boundingBox(),
    await bar(page, "Ship's log").boundingBox(),
  ];
  expect((viewport?.x ?? 0) + (viewport?.width ?? 0)).toBeLessThanOrEqual((track?.x ?? 0) + 0.5);
});

test("scroll area: with only a max-height, the bar and the Tab stop come with the overflow", async ({ page }) => {
  await page.goto(areas);
  const name = "Cargo manifest";
  await expect(region(page, name)).toHaveAttribute("tabindex", "-1");
  await expect(bar(page, name)).toHaveCount(0);
  const load = page.getByRole("button", { name: "Load a crate" });
  for (let index = 0; index < 6; index += 1) await load.click();
  await expect(region(page, name)).toHaveAttribute("tabindex", "0");
  await expect(bar(page, name)).toBeVisible();
  await page.getByRole("button", { name: "Unload" }).click();
  await expect(bar(page, name)).toHaveCount(0);
});

test("scroll area: the edges fade by how far there is to go, and a focused link comes into view", async ({ page }) => {
  await page.goto(areas);
  const stars = region(page, "Stars to steer by");
  const variable = (edge: string) =>
    stars.evaluate((element, of) => element.style.getPropertyValue(`--scroll-area-overflow-y-${of}`), edge);
  await expect.poll(() => variable("start")).toBe("0px");
  await stars.press("End");
  await expect.poll(() => variable("end")).toBe("0px");
  await expect(root(page, "Stars to steer by")).toHaveAttribute("data-overflow-y-start", "");

  await page.getByRole("link", { name: "Juliett", exact: true }).focus();
  await expect(page.getByRole("link", { name: "Juliett", exact: true })).toBeInViewport();
  await expect.poll(() => left(page, "Signal flags")).toBeGreaterThan(0);
});

test("scroll area: a pointer drags the thumb, clicks the track and turns the wheel", async ({ page, isMobile }) => {
  test.skip(!!isMobile, "there is no pointer on a phone");
  await page.goto(areas);
  const name = "Ship's log";
  const thumb = bar(page, name).locator('[data-part="scroll-area-thumb"]');
  await thumb.scrollIntoViewIfNeeded();
  const box = await thumb.boundingBox();
  if (!box) throw new Error("no thumb");
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2, box.y + 500, { steps: 5 });
  const end = await region(page, name).evaluate((element) => element.scrollHeight - element.clientHeight);
  await expect.poll(() => top(page, name)).toBe(end);
  await page.mouse.up();

  const track = await bar(page, name).boundingBox();
  await page.mouse.click((track?.x ?? 0) + 5, (track?.y ?? 0) + 2);
  await expect.poll(() => top(page, name)).toBe(0);

  await page.mouse.wheel(0, 100);
  await expect.poll(() => top(page, name)).toBeGreaterThan(0);
});

test.describe("touch", () => {
  test.use({ hasTouch: true });

  test("scroll area: a finger scrolls it", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "only Chromium can be told to swipe");
    await page.goto(areas);
    const name = "Ship's log";
    await region(page, name).scrollIntoViewIfNeeded();
    const box = await region(page, name).boundingBox();
    const session = await page.context().newCDPSession(page);
    const x = (box?.x ?? 0) + 100;
    const touch = (type: "touchStart" | "touchMove" | "touchEnd", y?: number) =>
      session.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: y === undefined ? [] : [{ x, y: (box?.y ?? 0) + y }],
      });
    await touch("touchStart", 150);
    for (const y of [110, 70, 30]) await touch("touchMove", y);
    await touch("touchEnd");
    await expect.poll(() => top(page, name)).toBeGreaterThan(0);
  });
});

test("scroll area: the playground takes a bar away, and right to left puts the other on the left", async ({ page }) => {
  await page.goto(areas);
  const name = "Rigging";
  await expect(bar(page, name)).toBeVisible();
  await expect(bar(page, name, "horizontal")).toBeVisible();
  await page.getByRole("switch", { name: "Right to left" }).check();
  await expect(bar(page, name)).toBeVisible();
  await expect
    .poll(async () => (await bar(page, name).boundingBox())?.x ?? Number.NaN)
    .toBeLessThan((await region(page, name).boundingBox())?.x ?? 0);
  await page.getByRole("switch", { name: "Vertical bar" }).uncheck();
  await expect(bar(page, name)).toHaveCount(0);
});
