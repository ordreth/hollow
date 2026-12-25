import { expect, type Locator, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const control = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const group = (page: Page, name: string) => page.getByRole("group", { name, exact: true });
const paint = (target: Locator) => target.evaluate((element) => getComputedStyle(element).backgroundColor);
const spot = async (target: Locator) => {
  const found = await target.boundingBox();
  if (!found) throw new Error("not on screen");
  return found;
};

test.describe("style", () => {
  test("toggle-group: takes the tokens, pressed and focused", async ({ page }) => {
    await page.goto(app("&app=accent"));
    const left = control(page, "ToggleGroup left");
    await expect(group(page, "ToggleGroup side")).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(group(page, "ToggleGroup side")).toHaveCSS("height", "36px");
    await expect(left).toHaveCSS("border-top-color", "rgba(0, 0, 0, 0)");
    await left.press(" ");
    await expect(left).toHaveCSS("border-top-color", "rgb(1, 2, 3)");
    await expect(left).toHaveCSS("color", "rgb(1, 2, 3)");
    await expect(left).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    await expect(left).not.toHaveCSS("box-shadow", "none");
  });

  test("toggle-group: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(group(page, "ToggleGroup side")).toHaveCSS("background-color", "rgb(28, 28, 31)");
  });

  test("toggle-group: the app's classes win", async ({ page }) => {
    await page.goto(app());
    await expect(control(page, "ToggleGroup restyled")).toHaveCSS("border-top-left-radius", "0px");
    await expect(control(page, "ToggleGroup left")).toHaveCSS("border-top-left-radius", "6px");
  });

  test("toggle-group: an item that triggers a tooltip keeps its look", async ({ page }) => {
    await page.goto(app());
    const hinted = control(page, "ToggleGroup hinted");
    await expect(hinted).toHaveCSS("height", "30px");
    await hinted.click();
    await expect(hinted).toHaveAttribute("aria-pressed", "true");
    await expect(hinted).not.toHaveCSS("box-shadow", "none");
    await expect(control(page, "ToggleGroup right")).toHaveAttribute("aria-pressed", "false");
  });

  test("toggle-group: in right-to-left text the first is at the right, and a vertical one stacks", async ({ page }) => {
    await page.goto(app());
    const first = await spot(control(page, "ToggleGroup first"));
    expect(first.x).toBeGreaterThan((await spot(control(page, "ToggleGroup second"))).x);
    const top = await spot(control(page, "ToggleGroup top"));
    const bottom = await spot(control(page, "ToggleGroup bottom"));
    expect(bottom.y).toBeGreaterThan(top.y);
    expect(bottom.width).toBe(top.width);
  });

  test("toggle-group: in a disabled Fieldset its items are dimmed", async ({ page }) => {
    await page.goto(app());
    const inside = control(page, "ToggleGroup in a fieldset");
    await expect(inside).toBeDisabled();
    await expect(inside).toHaveCSS("opacity", "0.5");
  });

  test("toggle-group: many and long ones wrap on a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    for (const name of ["ToggleGroup side", "ToggleGroup months", "ToggleGroup wordy"]) {
      const found = await spot(group(page, name));
      expect(found.x + found.width, name).toBeLessThanOrEqual(320);
      const past = await group(page, name).evaluate((element) => element.scrollWidth - element.clientWidth);
      expect(past, name).toBeLessThanOrEqual(0);
    }
  });

  test("toggle-group: forced colours tell a pressed one from the others", async ({ page, browserName }) => {
    test.skip(browserName === "webkit", "WebKit has no forced colours");
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto(app());
    const right = await paint(control(page, "ToggleGroup right"));
    expect(right).not.toBe(await paint(control(page, "ToggleGroup left")));
  });

  test.describe("with a finger", () => {
    test.use({ hasTouch: true });

    test("toggle-group: items large enough to hit", async ({ page }) => {
      await page.goto(app());
      await expect(control(page, "ToggleGroup left")).toHaveCSS("height", "44px");
    });
  });

  test("toggle-group: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await expect(control(page, "ToggleGroup left")).toHaveCSS("transition-property", "none");
  });
});

test.describe("security", () => {
  test("toggle-group: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await control(page, "ToggleGroup left").click();
      await page.keyboard.press("ArrowRight");
      await expect(control(page, "ToggleGroup right")).toBeFocused();
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("toggle-group: 500 items arrive and one is pressed quickly", async ({ page }) => {
    await page.goto(app());
    let start = Date.now();
    await control(page, "ToggleGroup add many").click();
    await expect(control(page, "ToggleGroup row 499")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    start = Date.now();
    await control(page, "ToggleGroup row 499").click();
    await expect(control(page, "ToggleGroup row 499")).toHaveAttribute("aria-pressed", "true");
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("toggle-group: pressing adds no nodes", async ({ page }) => {
    await page.goto(app());
    const left = control(page, "ToggleGroup left");
    const cycle = async () => {
      await left.click();
      await expect(left).toHaveAttribute("aria-pressed", "true");
      await control(page, "ToggleGroup right").click();
      await expect(left).toHaveAttribute("aria-pressed", "false");
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
