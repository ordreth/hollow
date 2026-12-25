import { expect, type Locator, type Page, test } from "@playwright/test";
import { pageChecks, standStill } from "../shared";

const gallery = "/__ui.html#/tabs";

standStill();
pageChecks(gallery);

const list = (page: Page, name: string) => page.getByRole("tablist", { name, exact: true });
const tab = (scope: Page | Locator, name: string) => scope.getByRole("tab", { name, exact: true });
const panel = (page: Page, name: string) => page.getByRole("tabpanel", { name, exact: true });
const examples = (page: Page) => page.locator("#examples");
const chosen = async (control: Locator) => {
  await expect(control).toBeFocused();
  await expect(control).toHaveAttribute("aria-selected", "true");
};
const focusedOnly = async (control: Locator) => {
  await expect(control).toBeFocused();
  await expect(control).toHaveAttribute("aria-selected", "false");
};
// how far the indicator is from lying along the active tab, in pixels
const astray = (tabs: Locator, axis: "x" | "y" = "x") =>
  tabs.evaluate((element, axis) => {
    const rect = (selector: string) => element.querySelector(selector)?.getBoundingClientRect() as DOMRect;
    const [on, mark] = [rect("[data-active]"), rect('[data-part="tabs-indicator"]')];
    return axis === "x"
      ? Math.abs(on.x - mark.x) + Math.abs(on.width - mark.width)
      : Math.abs(on.y - mark.y) + Math.abs(on.height - mark.height);
  }, axis);
const lies = (tabs: Locator, axis?: "x" | "y") => expect.poll(() => astray(tabs, axis)).toBeLessThan(1.5);
// inside the list that scrolls, not cut off
const inView = (control: Locator) =>
  expect
    .poll(() =>
      control.evaluate((element) => {
        const own = element.getBoundingClientRect();
        const around = (element.parentElement as Element).getBoundingClientRect();
        return own.left >= around.left - 1 && own.right <= around.right + 1;
      }),
    )
    .toBe(true);

test("tabs: the keys do what the gallery says", async ({ page }) => {
  await page.goto(gallery);
  const specimen = list(page, "Passages");
  const [north, east, west] = [tab(specimen, "North"), tab(specimen, "East"), tab(specimen, "West")];

  await north.focus();
  for (const [key, to] of [
    ["ArrowRight", east],
    ["ArrowRight", west],
    ["ArrowRight", north],
    ["ArrowLeft", west],
    ["Home", north],
    ["End", west],
  ] as const) {
    await page.keyboard.press(key);
    await expect(to).toBeFocused();
  }
  // moving chose nothing
  await expect(north).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowDown");
  await focusedOnly(west);

  await page.keyboard.press("Enter");
  await chosen(west);
  await expect(panel(page, "West")).toHaveText("The west passage.");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press(" ");
  await chosen(east);
  await lies(specimen);

  // Tab goes on to the panel, and comes back to the list in one press
  await page.keyboard.press("Tab");
  await expect(panel(page, "East")).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(east).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(specimen.locator(":focus")).toHaveCount(0);
});

test("tabs: a vertical list takes the up and down arrows, and activateOnFocus chooses", async ({ page }) => {
  await page.goto(gallery);
  const kit = list(page, "Kit");
  const [rope, lamp, boots] = [tab(kit, "Rope"), tab(kit, "Lamp"), tab(kit, "Spare boots and warm socks")];
  await expect(kit).toHaveAttribute("aria-orientation", "vertical");
  await lies(kit, "y");

  await rope.focus();
  for (const [key, to] of [
    ["ArrowDown", lamp],
    ["ArrowDown", boots],
    ["ArrowDown", rope],
    ["ArrowUp", boots],
    ["Home", rope],
    ["End", boots],
  ] as const) {
    await page.keyboard.press(key);
    await chosen(to);
    await lies(kit, "y");
  }
  await page.keyboard.press("ArrowRight");
  await chosen(boots);

  // beside the list, not under it
  const [side, pane] = [await kit.boundingBox(), await panel(page, "Spare boots and warm socks").boundingBox()];
  expect(pane?.x).toBeGreaterThanOrEqual((side?.x ?? 0) + (side?.width ?? 0));
});

test("tabs: a press shows its panel, and the indicator goes with it", async ({ page }) => {
  await page.goto(gallery);
  const harbour = list(page, "Harbour");
  await lies(harbour);
  await tab(harbour, "Daylight").click();
  await expect(panel(page, "Daylight")).toContainText("05:31");
  await expect(panel(page, "Tides")).toHaveCount(0);
  await expect(tab(harbour, "Daylight")).toHaveAttribute("aria-controls", /./);
  await lies(harbour);
});

test("tabs: the indicator moves by CSS, unless motion is reduced", async ({ page }) => {
  await page.goto(gallery);
  const mark = list(page, "Harbour").locator('[data-part="tabs-indicator"]');
  await expect(mark).toHaveCSS("transition-property", "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(mark).toHaveCSS("transition-property", "translate, width, height");
});

test("tabs: a controlled list follows what else changes it", async ({ page }) => {
  await page.goto(gallery);
  const trip = list(page, "Expedition");
  await page.getByRole("button", { name: "Go on to descend" }).click();
  await expect(tab(trip, "Descend")).toHaveAttribute("aria-selected", "true");
  await lies(trip);
  // the arrows start from the tab chosen from outside
  await tab(trip, "Descend").focus();
  await page.keyboard.press("ArrowRight");
  await focusedOnly(tab(trip, "Return"));
});

test("tabs: a disabled tab takes focus but is never chosen, and a list without indicator marks", async ({ page }) => {
  await page.goto(gallery);
  const caves = list(page, "One closed");
  const [upper, flooded, dry] = [tab(caves, "Upper cave"), tab(caves, "Flooded cave"), tab(caves, "Dry cave")];
  await expect(flooded).toHaveAttribute("aria-disabled", "true");
  await upper.focus();
  await page.keyboard.press("ArrowRight");
  await focusedOnly(flooded);
  await page.keyboard.press("Enter");
  await page.keyboard.press(" ");
  await flooded.click({ force: true });
  await expect(upper).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press(" ");
  await chosen(dry);

  const bare = list(page, "No indicator");
  await expect(tab(bare, "Granite")).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(tab(bare, "Basalt")).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  // with an indicator the tab itself stays clear
  await expect(dry).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
});

test("tabs: your own indicator lies behind the tab", async ({ page }) => {
  await page.goto(gallery);
  const range = list(page, "Range");
  await tab(range, "Month").click();
  await lies(range, "x");
  await lies(range, "y");
});

test("tabs: keepMounted keeps what was typed", async ({ page }) => {
  await page.goto(gallery);
  const report = list(page, "Report");
  await page.getByRole("textbox", { name: "Your name" }).fill("Kestrel");
  await tab(report, "Notes").click();
  await expect(page.getByRole("textbox", { name: "Your name" })).toBeHidden();
  await tab(report, "Finder").click();
  await expect(page.getByRole("textbox", { name: "Your name" })).toHaveValue("Kestrel");
});

test("tabs: right to left, the arrows turn around", async ({ page }) => {
  await page.goto(gallery);
  const drinks = list(page, "المشروبات");
  const [tea, coffee, juice] = [tab(drinks, "الشاي"), tab(drinks, "القهوة"), tab(drinks, "العصير")];
  const x = async (control: Locator) => (await control.boundingBox())?.x ?? 0;
  expect(await x(tea)).toBeGreaterThan(await x(coffee));
  await lies(drinks);

  await tea.focus();
  for (const [key, to] of [
    ["ArrowLeft", coffee],
    ["ArrowLeft", juice],
    ["ArrowRight", coffee],
    ["End", juice],
  ] as const) {
    await page.keyboard.press(key);
    await expect(to).toBeFocused();
  }
  await page.keyboard.press("Enter");
  await chosen(juice);
  await lies(drinks);
});

test("tabs: more than fit scroll on a 320px screen, both ways round", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto(gallery);
  const log = list(page, "Survey log");
  const box = await log.boundingBox();
  expect((box?.x ?? 0) + (box?.width ?? 999)).toBeLessThanOrEqual(320);
  expect(await log.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(true);

  await tab(log, "January").focus();
  await page.keyboard.press("End");
  await inView(tab(log, "December"));
  await page.keyboard.press("Enter");
  await chosen(tab(log, "December"));
  // measured inside what scrolls, the indicator is still on it
  await lies(log);
  await page.keyboard.press("Home");
  await inView(tab(log, "January"));
  await lies(log);

  await page.getByRole("switch", { name: "Right to left" }).check();
  await page.getByRole("switch", { name: "Many chambers" }).check();
  const rock = list(page, "Chambers");
  await tab(rock, "Entrance").focus();
  await page.keyboard.press("End");
  await inView(tab(rock, "The long crawl"));
  await page.keyboard.press(" ");
  await chosen(tab(rock, "The long crawl"));
  await lies(rock);
});

test("tabs: the playground turns, closes, and changes its layers", async ({ page }) => {
  await page.goto(gallery);
  const stage = page.locator("#playground .stage");
  const rock = list(page, "Chambers");
  const toggle = (name: string) => page.getByRole("switch", { name });
  const code = page.getByRole("region", { name: "Code for the playground" });

  await tab(rock, "Sump").click();
  await expect(stage.getByRole("tabpanel")).toContainText("71 m");
  await lies(rock);

  await toggle("Vertical").check();
  await expect(rock).toHaveAttribute("aria-orientation", "vertical");
  await expect(tab(rock, "Sump")).toHaveAttribute("aria-selected", "true");
  await lies(rock, "y");
  await expect(code).toContainText('orientation="vertical"');
  await toggle("Vertical").uncheck();
  await toggle("Right to left").check();
  await lies(rock);
  await expect(code).toContainText("<DirectionProvider");
  await toggle("Right to left").uncheck();

  await toggle("Arrows go round").uncheck();
  await tab(rock, "Sump").focus();
  await page.keyboard.press("ArrowRight");
  await expect(tab(rock, "Sump")).toBeFocused();
  await expect(code).toContainText("loopFocus={false}");

  await toggle("Activate on focus").check();
  await tab(rock, "Sump").focus();
  await page.keyboard.press("ArrowLeft");
  await chosen(tab(rock, "Great hall"));
  await expect(code).toContainText("activateOnFocus");

  await toggle("Sump closed").check();
  await expect(tab(rock, "Sump")).toHaveAttribute("aria-disabled", "true");
  await toggle("Many chambers").check();
  await expect(rock.getByRole("tab")).toHaveCount(8);
  await expect(tab(rock, "Great hall")).toHaveAttribute("aria-selected", "true");

  await toggle("Indicator").uncheck();
  await expect(rock.locator('[data-part="tabs-indicator"]')).toHaveCount(0);
  await toggle("Surface").uncheck();
  await expect(tab(rock, "Entrance")).toHaveAttribute("data-bare");
  await expect(code).not.toContainText("tabs.css");
});

test("tabs: the anatomy's specimen drives its layers", async ({ page }) => {
  await page.goto(gallery);
  await tab(list(page, "Specimen strata"), "Clay").click();
  const surface = page.locator(".exploder-world [data-tabs-tab]");
  await expect(surface.nth(2)).toHaveAttribute("data-active");
  await expect(surface.nth(0)).not.toHaveAttribute("data-active");
});

test.describe("touch", () => {
  test.use({ hasTouch: true });

  test("tabs: a tap chooses, but not a disabled one", async ({ page }) => {
    await page.goto(gallery);
    await tab(list(page, "Harbour"), "Weather").tap();
    await expect(panel(page, "Weather")).toContainText("Fog until noon");
    await lies(list(page, "Harbour"));
    // forced: a tap would otherwise wait for it to be enabled
    await tab(examples(page), "Flooded cave").tap({ force: true });
    await expect(tab(examples(page), "Upper cave")).toHaveAttribute("aria-selected", "true");
  });
});
