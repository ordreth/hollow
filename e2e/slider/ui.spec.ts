import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { combobox, option, pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/slider";

standStill();
pageChecks(path);

const slider = (page: Page, name: string) => page.getByRole("slider", { name, exact: true });
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
/** The whole slider a thumb belongs to. */
const root = (thumb: Locator) => thumb.locator('xpath=ancestor::*[@data-part="slider-root"]');

/** A point on the track: how far from its left and its top edge, from 0 to 1. */
async function at(thumb: Locator, x: number, y = 0.5) {
  const track = root(thumb).locator('[data-part="slider-track"]');
  await track.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  const box = await track.boundingBox();
  if (!box) throw new Error("no track");
  return { x: box.x + box.width * x, y: box.y + box.height * y };
}

const press = async (page: Page, thumb: Locator, x: number, y?: number) => {
  const point = await at(thumb, x, y);
  await page.mouse.click(point.x, point.y);
};

test("slider: a form that fails is accessible, light and dark", async ({ page }) => {
  await page.goto(path);
  await button(page, "Book the descent").click();
  await expect(page.getByText("Eight hours at most.")).toBeVisible();
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    expect(await serious(new AxeBuilder({ page }).include("#examples"))).toEqual([]);
  }
});

test("slider: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const lamp = slider(page, "Lamp");
  const to = async (key: string, value: string) => {
    await page.keyboard.press(key);
    await expect(lamp, key).toHaveValue(value);
  };
  await lamp.focus();
  await to("ArrowRight", "51");
  await to("ArrowUp", "52");
  await to("ArrowLeft", "51");
  await to("ArrowDown", "50");
  await to("PageUp", "60");
  await to("PageDown", "50");
  await to("Shift+ArrowRight", "60");
  await to("Shift+ArrowDown", "50");
  await to("End", "100");
  await to("Home", "0");

  // one stop for each thumb of a range, and Home and End stop at the other
  const low = slider(page, "Lowest price");
  const high = slider(page, "Highest price");
  await low.focus();
  await page.keyboard.press("Tab");
  await expect(high).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(low).toBeFocused();
  await page.keyboard.press("End");
  await expect(low).toHaveValue("360");
  await high.focus();
  await page.keyboard.press("Home");
  await expect(high).toHaveValue("380");
  await expect(low).toHaveAttribute("aria-valuetext", "€360 start range");
});

test("slider: right to left and standing up, keys and pointer follow", async ({ page }) => {
  await page.goto(path);
  const light = slider(page, "السطوع");
  await light.focus();
  await page.keyboard.press("ArrowLeft");
  await expect(light).toHaveValue("31");
  await page.keyboard.press("ArrowRight");
  await expect(light).toHaveValue("30");
  await press(page, light, 0.2);
  await expect(light).toHaveValue("80");

  const bass = slider(page, "Bass");
  await expect(bass).toHaveAttribute("aria-orientation", "vertical");
  await bass.focus();
  await page.keyboard.press("ArrowUp");
  await expect(bass).toHaveValue("71");
  await page.keyboard.press("ArrowDown");
  await expect(bass).toHaveValue("70");
  await press(page, bass, 0.5, 0.75);
  await expect(bass).toHaveValue("25");
});

test("slider: a press moves the thumb, and a drag is saved when let go", async ({ page }) => {
  await page.goto(path);
  const volume = slider(page, "Volume");
  await press(page, volume, 0.75);
  await expect(volume).toHaveValue("75");
  await expect(volume).toBeFocused();
  await expect(root(volume).locator('[data-part="slider-value"]')).toHaveText("75");

  const depth = slider(page, "Depth in metres");
  const from = await at(depth, 0.25);
  const to = await at(depth, 0.5);
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(to.x, to.y, { steps: 5 });
  await expect(depth).toHaveValue("300");
  await expect(root(depth)).toHaveAttribute("data-dragging");
  await expect(page.getByText("Saved: 150 m")).toBeVisible();
  await page.mouse.up();
  await expect(page.getByText("Saved: 300 m")).toBeVisible();
});

test("slider: a dragged thumb of a range pushes the other", async ({ page }) => {
  await page.goto(path);
  const low = slider(page, "Lowest price");
  const from = await at(low, 120 / 500);
  const to = await at(low, 0.9);
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(to.x, to.y, { steps: 8 });
  await page.mouse.up();
  await expect(low).toHaveValue("450");
  await expect(slider(page, "Highest price")).toHaveValue("470");
});

test("slider: a Field checks it and sends it by name", async ({ page }) => {
  await page.goto(path);
  const hours = slider(page, "Hours underground");
  const send = button(page, "Book the descent");
  await send.click();
  await expect(hours).toBeFocused();
  await expect(hours).toHaveAttribute("aria-invalid", "true");
  await expect(root(hours)).toHaveAttribute("data-invalid");
  await expect(hours).toHaveAccessibleDescription("Lamps last eight. Eight hours at most.");
  await press(page, hours, 0.5);
  await send.click();
  await expect(page.getByText(/^Booked for [67] h$/)).toBeVisible();
});

test("slider: the states are what they say", async ({ page }) => {
  await page.goto(path);
  await expect(slider(page, "At the start")).toHaveValue("0");
  await expect(slider(page, "At the end")).toHaveValue("100");
  await expect(slider(page, "Invalid")).toHaveAttribute("aria-invalid", "true");
  for (const name of ["Disabled", "In a disabled group"]) {
    const thumb = slider(page, name);
    await expect(thumb).toBeDisabled();
    const before = await thumb.inputValue();
    await press(page, thumb, 0.9);
    await expect(thumb).toHaveValue(before);
  }
});

test("slider: the playground splits, turns and stands it up", async ({ page }) => {
  await page.goto(path);
  const stage = page.locator(".slider-stage");
  const code = page.getByRole("region", { name: "Code for the playground" });
  const choose = async (label: string, value: string) => {
    await combobox(page, label).press("Enter");
    await option(page, value).click();
  };
  const toggle = (name: string) => page.getByRole("switch", { name });

  await press(page, slider(page, "Echo"), 0.1);
  await expect(stage.locator(".slider-echo [data-on]")).toHaveCount(4);

  await choose("Thumbs", "range");
  await choose("Step", "25");
  await choose("Collision", "none");
  const from = slider(page, "From");
  await from.focus();
  await page.keyboard.press("ArrowRight");
  await expect(from).toHaveValue("50");
  await expect(code).toContainText("defaultValue={[50, 75]}");
  await expect(code).toContainText('thumbCollisionBehavior="none"');
  await expect(code).toContainText('aria-label="To"');

  await toggle("Right to left").check();
  await expect(code).toContainText('<DirectionProvider direction="rtl">');
  await from.focus();
  await page.keyboard.press("ArrowLeft");
  await expect(from).toHaveValue("75");

  await choose("Orientation", "vertical");
  await expect(from).toHaveAttribute("aria-orientation", "vertical");
  await toggle("Disabled").check();
  await expect(from).toBeDisabled();
  await toggle("Value").uncheck();
  await expect(stage.locator('[data-part="slider-value"]')).toHaveCount(0);
  await toggle("Surface").uncheck();
  await expect(stage.locator('[data-part="slider-thumb"]').first()).toHaveAttribute("data-bare");
  await expect(code).not.toContainText("slider.css");
});

test("slider: the anatomy's specimen drives its layers", async ({ page }) => {
  await page.goto(path);
  const specimen = slider(page, "Specimen level");
  await specimen.focus();
  await page.keyboard.press("End");
  await expect(page.locator('.exploder-world [data-part="slider-value"]')).toHaveText("100");
  await expect(page.locator(".exploder-world .aria")).toContainText('aria-valuenow="100"');
});

test.describe("touch", () => {
  test.use({ hasTouch: true });

  test("slider: a tap moves the nearest thumb", async ({ page }) => {
    await page.goto(path);
    const volume = slider(page, "Volume");
    const point = await at(volume, 0.9);
    await page.touchscreen.tap(point.x, point.y);
    await expect(volume).toHaveValue("90");

    const high = slider(page, "Highest price");
    const near = await at(high, 0.9);
    await page.touchscreen.tap(near.x, near.y);
    await expect(high).toHaveValue("450");
    await expect(slider(page, "Lowest price")).toHaveValue("120");
  });
});
