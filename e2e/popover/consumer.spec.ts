import { expect, type Page, test } from "@playwright/test";
import { app, insideNarrowScreen, nodeCount, violations } from "../shared";

const popup = (page: Page) => page.locator('[data-part="popover-popup"][data-open]');
const trigger = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const open = async (page: Page, name: string) => {
  await trigger(page, name).press("Enter");
  await expect(popup(page)).toBeVisible();
};
const close = async (page: Page) => {
  await page.keyboard.press("Escape");
  await expect(popup(page)).toBeHidden();
};

test.describe("style", () => {
  test("popover: has its looks and takes the tokens", async ({ page }) => {
    await page.goto(app("&app=accent"));
    await open(page, "Popover plain");
    await expect(popup(page)).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(popup(page)).toHaveCSS("border-top-width", "1px");
    await expect(popup(page)).toHaveCSS("padding-top", "16px");
    await expect(popup(page).locator('[data-part="popover-arrow"]')).toHaveCSS("width", "10px");
    await expect(popup(page).getByRole("button", { name: "Popover done" })).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    await expect(page.locator('[data-part="popover-positioner"]')).toHaveCSS("z-index", "50");
    await expect(page.locator('[data-part="popover-backdrop"]')).toHaveCount(0);
  });

  test("popover: the arrow of a logical side has its border on the two sides that show", async ({ page }) => {
    await page.goto(app());
    await open(page, "Popover beside");
    const arrow = popup(page).locator('[data-part="popover-arrow"]');
    const sides = () =>
      arrow.evaluate((el) =>
        ["top", "right", "bottom", "left"].map((side) => getComputedStyle(el).getPropertyValue(`border-${side}-width`)),
      );
    await expect(popup(page)).toHaveAttribute("data-side", "inline-end");
    expect(await sides()).toEqual(["0px", "0px", "1px", "1px"]);
    // the app says right to left, and the arrow is on the other edge
    await page.evaluate(() => {
      document.documentElement.dir = "rtl";
    });
    expect(await sides()).toEqual(["1px", "1px", "0px", "0px"]);
  });

  test("popover: follows the app into the dark, and dims the page where asked", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await open(page, "Popover modal");
    await expect(popup(page)).toHaveCSS("background-color", "rgb(28, 28, 31)");
    await expect(page.locator('[data-part="popover-backdrop"]')).toHaveCSS("background-color", "rgba(0, 0, 0, 0.65)");
  });

  test("popover: the app's classes win", async ({ page }) => {
    await page.goto(app());
    await expect(trigger(page, "Popover restyled")).toHaveCSS("border-top-left-radius", "0px");
    await open(page, "Popover restyled");
    await expect(popup(page)).toHaveCSS("padding-top", "40px");
    await expect(popup(page)).toHaveCSS("max-width", "128px");
    await expect(page.locator('[data-part="popover-backdrop"]')).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  });

  test("popover: stays inside a narrow screen, and a long one scrolls in it", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 480 });
    await page.goto(app());
    await open(page, "Popover plain");
    await insideNarrowScreen(page, "popover-popup");
    // a word longer than the screen does not push the popup past it
    expect(await popup(page).evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
    await close(page);
    await open(page, "Popover second");
    await insideNarrowScreen(page, "popover-popup");
    await close(page);
    await open(page, "Popover long");
    await expect.poll(async () => (await popup(page).boundingBox())?.height ?? 999).toBeLessThanOrEqual(480);
    expect(await popup(page).evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
  });

  test("popover: a shared one is measured wrapped, so the positioner is as wide as the popup", async ({ page }) => {
    await page.goto(app());
    const widths = () =>
      page.evaluate(() =>
        ["positioner", "popup"].map(
          (part) => document.querySelector(`[data-part="popover-${part}"][data-open]`)?.getBoundingClientRect().width,
        ),
      );
    await trigger(page, "Popover first").click();
    await expect(popup(page)).toHaveText("The first");
    await trigger(page, "Popover second").click();
    await expect.poll(widths).toEqual([320, 320]);
  });

  test("popover: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await open(page, "Popover modal");
    await expect(popup(page)).toHaveCSS("transition-property", "none");
    await expect(page.locator('[data-part="popover-backdrop"]')).toHaveCSS("transition-property", "none");
    await close(page);
    await open(page, "Popover first");
    await expect(popup(page)).toHaveCSS("transition-property", "none");
    await expect(page.locator('[data-part="popover-positioner"]')).toHaveCSS("transition-property", "none");
  });

  test("popover: inside a dialog it lies above, takes a field, and Escape closes it first", async ({ page }) => {
    await page.goto(app());
    await trigger(page, "Popover window").press("Enter");
    await trigger(page, "Popover inside").press("Enter");
    const note = page.getByRole("textbox", { name: "Popover note" });
    await expect(note).toBeFocused();
    await note.fill("seals");
    // the popup of the popover is what the pointer meets, not the dialog or its backdrop
    await popup(page)
      .filter({ hasText: "Popover note" })
      .click({ position: { x: 4, y: 4 } });
    await expect(note).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(note).toBeHidden();
    await expect(trigger(page, "Popover inside")).toBeFocused();
    await expect(page.getByRole("dialog", { name: "Popover host" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
  });
});

test.describe("security", () => {
  test("popover: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      for (const name of ["Popover plain", "Popover sprung", "Popover modal", "Popover first", "Popover second"]) {
        await open(page, name);
        await close(page);
      }
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("popover: 500 of them arrive and answer quickly", async ({ page }) => {
    await page.goto(app());
    let start = Date.now();
    await trigger(page, "Popover crowd").click();
    await expect(trigger(page, "Popover no. 499")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    start = Date.now();
    await open(page, "Popover no. 250");
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("popover: opening and closing again and again adds no nodes", async ({ page }) => {
    await page.goto(app());
    const cycle = async () => {
      for (const name of ["Popover plain", "Popover sprung", "Popover first"]) {
        await open(page, name);
        await close(page);
        await expect(page.locator('[data-part="popover-portal"]')).toHaveCount(0);
      }
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
