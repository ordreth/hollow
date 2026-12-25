import { expect, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const picture =
  '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="64"><rect width="96" height="64" fill="#3a4fd8"/></svg>';

test.beforeEach(async ({ page }) => {
  await page.route("**/avatar-face.svg", (route) => route.fulfill({ contentType: "image/svg+xml", body: picture }));
  await page.route("**/avatar-torn.svg", (route) => route.fulfill({ status: 404 }));
});

const image = (page: Page, name: string) => page.getByRole("img", { name, exact: true });
const root = (page: Page, name: string) => image(page, name).locator("..");
// the picture fades out over its stand-in, and both answer to the name until it has: wait for it to be gone
const stoodIn = async (page: Page) => {
  await expect(page.getByAltText("Avatar pictured")).toHaveCount(0);
  await expect(image(page, "Avatar pictured")).toHaveAttribute("data-part", "avatar-fallback");
};

test.describe("style", () => {
  test("avatar: a circle that takes the tokens", async ({ page }) => {
    await page.goto(app("&app=accent"));
    const lettered = root(page, "Avatar lettered");
    await expect(lettered).toHaveCSS("width", "40px");
    await expect(lettered).toHaveCSS("height", "40px");
    await expect(lettered).toHaveCSS("border-top-left-radius", "50%");
    await expect(lettered).toHaveCSS("font-size", "15px");
    await lettered.evaluate((element) => element.style.setProperty("--ui-border", "rgb(1, 2, 3)"));
    await expect(lettered).toHaveCSS("border-top-color", "rgb(1, 2, 3)");
  });

  test("avatar: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(root(page, "Avatar lettered")).toHaveCSS("color", "rgb(244, 244, 245)");
  });

  test("avatar: the picture covers the circle, whatever its shape", async ({ page }) => {
    await page.goto(app());
    for (const name of ["Avatar pictured", "Avatar kept"]) {
      const shown = image(page, name);
      await expect(shown).toHaveAttribute("data-part", "avatar-image");
      await expect(shown).toHaveCSS("object-fit", "cover");
      await expect(shown).toHaveCSS("width", "38px");
      await expect(shown).toHaveCSS("height", "38px");
      await expect(shown).toHaveCSS("opacity", "1");
    }
  });

  test("avatar: the app's classes win, and its variable sizes it", async ({ page }) => {
    await page.goto(app());
    await expect(root(page, "Avatar restyled")).toHaveCSS("border-top-left-radius", "0px");
    const large = root(page, "Avatar large");
    await expect(large).toHaveCSS("width", "64px");
    await expect(large).toHaveCSS("font-size", "24px");
  });

  test("avatar: a narrow screen is not widened", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    const box = await root(page, "Avatar large").boundingBox();
    expect(box && box.x + box.width).toBeLessThanOrEqual(320);
  });

  test("avatar: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await expect(image(page, "Avatar pictured")).toHaveCSS("transition-property", "none");
  });
});

test.describe("security", () => {
  test("avatar: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await expect(image(page, "Avatar pictured")).toHaveAttribute("data-part", "avatar-image");
      await page.getByRole("button", { name: "Avatar tear" }).click();
      await stoodIn(page);
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("avatar: 500 of them arrive quickly", async ({ page }) => {
    await page.goto(app());
    const start = Date.now();
    await page.getByRole("button", { name: "Avatar add many" }).click();
    await expect(image(page, "Avatar row 499")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
  });

  test("avatar: changing its picture leaves no nodes behind", async ({ page }) => {
    await page.goto(app());
    const tear = page.getByRole("button", { name: "Avatar tear" });
    const shown = image(page, "Avatar pictured");
    const cycle = async () => {
      await tear.click();
      await stoodIn(page);
      await tear.click();
      await expect(shown).toHaveAttribute("data-part", "avatar-image");
    };
    await cycle();
    const before = await nodeCount(page);
    for (let index = 0; index < 10; index += 1) await cycle();
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
