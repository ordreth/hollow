import { expect, type Locator, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const slider = (page: Page, name: string) => page.getByRole("slider", { name, exact: true });
const root = (thumb: Locator) => thumb.locator('xpath=ancestor::*[@data-part="slider-root"]');
const part = (thumb: Locator, name: string) => root(thumb).locator(`[data-part="slider-${name}"]`).first();

const press = async (thumb: Locator, x: number, y = 0.5) => {
  const track = part(thumb, "track");
  await track.evaluate((element) => element.scrollIntoView({ block: "center" }));
  const box = await track.boundingBox();
  if (!box) throw new Error("no track");
  await thumb.page().mouse.click(box.x + box.width * x, box.y + box.height * y);
};

test.describe("style", () => {
  test("slider: takes the tokens, and an invalid one is marked", async ({ page }) => {
    await page.goto(app("&app=accent"));
    const plain = slider(page, "Slider plain");
    await expect(part(plain, "indicator")).toHaveCSS("background-color", "rgb(1, 2, 3)");
    await expect(part(plain, "thumb")).toHaveCSS("border-top-color", "rgb(1, 2, 3)");
    await expect(part(plain, "track")).toHaveCSS("background-color", "rgb(212, 212, 216)");
    await plain.focus();
    await page.keyboard.press("ArrowRight");
    await expect(part(plain, "thumb")).toHaveCSS("outline-color", "rgb(1, 2, 3)");

    await page.getByRole("button", { name: "Slider send" }).click();
    const depth = slider(page, "Slider depth");
    await expect(part(depth, "indicator")).toHaveCSS("background-color", "rgb(185, 28, 28)");
    await expect(part(depth, "thumb")).toHaveCSS("border-top-color", "rgb(185, 28, 28)");
  });

  test("slider: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(part(slider(page, "Slider plain"), "thumb")).toHaveCSS("background-color", "rgb(28, 28, 31)");
  });

  test("slider: the app's classes win", async ({ page }) => {
    await page.goto(app());
    await expect(part(slider(page, "Slider restyled"), "thumb")).toHaveCSS("border-top-left-radius", "0px");
    await expect(part(slider(page, "Slider plain"), "thumb")).toHaveCSS("border-top-left-radius", "50%");
  });

  test("slider: has a width of its own where nothing gives it one", async ({ page }) => {
    await page.goto(app());
    const box = await part(slider(page, "Slider unsized"), "control").boundingBox();
    expect(box?.width).toBe(192);
  });

  test("slider: its thumbs stay inside it, and inside a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    const wordy = page.getByRole("slider", { name: /^Slider with_a_very_long/ });
    await wordy.focus();
    await page.keyboard.press("End");
    const thumb = await part(wordy, "thumb").boundingBox();
    const whole = await root(wordy).boundingBox();
    expect((thumb?.x ?? 999) + (thumb?.width ?? 0)).toBeLessThanOrEqual((whole?.x ?? 0) + (whole?.width ?? 0));
    expect((whole?.x ?? 0) + (whole?.width ?? 999)).toBeLessThanOrEqual(320);
  });

  test("slider: standing up it is taller than wide, and fills from below", async ({ page }) => {
    await page.goto(app());
    const tall = slider(page, "Slider tall");
    const track = await part(tall, "track").boundingBox();
    const filled = await part(tall, "indicator").boundingBox();
    expect(track?.width).toBe(6);
    expect(filled?.width).toBe(6);
    expect((filled?.y ?? 0) + (filled?.height ?? 0)).toBeCloseTo((track?.y ?? 0) + (track?.height ?? 1), 0);
    await press(tall, 0.5, 0.2);
    await expect(tall).toHaveValue("80");
  });

  test("slider: right to left it fills from the right", async ({ page }) => {
    await page.goto(app());
    const mirrored = slider(page, "Slider mirrored");
    const track = await part(mirrored, "track").boundingBox();
    const filled = await part(mirrored, "indicator").boundingBox();
    expect((filled?.x ?? 0) + (filled?.width ?? 0)).toBeCloseTo((track?.x ?? 0) + (track?.width ?? 1), 0);
    await press(mirrored, 0.2);
    await expect(mirrored).toHaveValue("80");
  });

  test.describe("with a finger", () => {
    test.use({ hasTouch: true });

    test("slider: what is pressed is larger, and the page still scrolls past it", async ({ page }) => {
      await page.goto(app());
      const plain = slider(page, "Slider plain");
      await expect(part(plain, "control")).toHaveCSS("height", "44px");
      await expect(part(plain, "control")).toHaveCSS("touch-action", "pan-y");
      await expect(part(plain, "thumb")).toHaveCSS("width", "24px");
      await expect(part(slider(page, "Slider tall"), "control")).toHaveCSS("touch-action", "pan-x");
    });
  });

  test("slider: stays visible with forced colors", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto(app());
    const plain = slider(page, "Slider plain");
    const colors = await Promise.all(
      [part(plain, "track"), part(plain, "indicator"), page.locator("body")].map((element) =>
        element.evaluate((node) => getComputedStyle(node).backgroundColor),
      ),
    );
    expect(new Set(colors).size).toBe(3);
  });

  test("slider: reduced motion turns the CSS transition off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await expect(part(slider(page, "Slider plain"), "thumb")).toHaveCSS("transition-property", "none");
  });
});

test.describe("beside other components", () => {
  test("slider: in a disabled Fieldset with no Field, the surface stops the pointer", async ({ page }) => {
    await page.goto(app());
    const closed = slider(page, "Slider closed");
    await expect(closed).toBeDisabled();
    await press(closed, 0.9);
    await expect(closed).toHaveValue("40");
  });

  test("slider: a Form sends a Field's number once it passes", async ({ page }) => {
    await page.goto(app());
    const send = page.getByRole("button", { name: "Slider send" });
    const depth = slider(page, "Slider depth");
    await send.click();
    await expect(depth).toBeFocused();
    await expect(page.getByText("Slider too deep")).toBeVisible();
    await press(depth, 0.3);
    await send.click();
    await expect(page.getByText('Slider sent {"depth":30}')).toBeVisible();
  });
});

test.describe("security", () => {
  test("slider: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await press(slider(page, "Slider plain"), 0.7);
      await slider(page, "Slider price to").press("ArrowLeft");
      await expect(slider(page, "Slider plain")).toHaveValue("70");
      await expect(slider(page, "Slider price to")).toHaveValue("79");
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("slider: two hundred arrive quickly, and leave nothing behind", async ({ page }) => {
    await page.goto(app());
    const toggle = page.getByRole("button", { name: "Slider two hundred" });
    const before = await nodeCount(page);
    const start = Date.now();
    await toggle.press("Enter");
    await expect(slider(page, "Slider number 199")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    await toggle.press("Enter");
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
