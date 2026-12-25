import { expect, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const box = (page: Page, name: string) => page.getByRole("textbox", { name, exact: true });
const group = (page: Page, name: string) => page.getByRole("group", { name, exact: true });
const written = (page: Page, name: string) =>
  group(page, name)
    .getByRole("textbox")
    .evaluateAll((inputs) => inputs.map((input) => (input as HTMLInputElement).value || "_").join(""));
const wide = (page: Page) => page.getByRole("group", { name: /^OTPField with_a_very_long/ });

test.describe("style", () => {
  test("otp-field: takes the tokens, and an invalid one is marked", async ({ page }) => {
    await page.goto(app("&app=accent"));
    const plain = box(page, "OTPField plain");
    await plain.focus();
    await expect(plain).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    await expect(plain).toHaveCSS("outline-style", "solid");

    await page.getByRole("button", { name: "OTPField send" }).click();
    await expect(box(page, "OTPField door, character 6 of 6")).toHaveCSS("border-top-color", "rgb(185, 28, 28)");
  });

  test("otp-field: its edge is darker than the border token, and a filled box darker still", async ({ page }) => {
    await page.goto(app());
    const plain = box(page, "OTPField plain");
    const edge = () => plain.evaluate((node) => getComputedStyle(node).borderTopColor);
    const empty = await edge();
    expect(empty).not.toBe("rgb(212, 212, 216)");
    await plain.fill("1");
    await expect.poll(edge).not.toBe(empty);
  });

  test("otp-field: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(box(page, "OTPField plain")).toHaveCSS("background-color", "rgb(28, 28, 31)");
  });

  test("otp-field: the app's classes win", async ({ page }) => {
    await page.goto(app());
    await expect(box(page, "OTPField restyled")).toHaveCSS("border-top-left-radius", "0px");
    await expect(box(page, "OTPField plain")).toHaveCSS("border-top-left-radius", "8px");
  });

  test("otp-field: eight boxes shrink together inside a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    const places = await wide(page).getByRole("textbox").all();
    expect(places).toHaveLength(8);
    const sizes = [];
    for (const place of places) sizes.push(await place.boundingBox());
    for (const size of sizes) {
      // wide enough to read and to press, one height and one line
      expect(size?.width).toBeGreaterThanOrEqual(24);
      expect(Math.abs((size?.width ?? 0) - (sizes[0]?.width ?? 0))).toBeLessThan(1);
      expect(size?.y).toBe(sizes[0]?.y);
      expect((size?.x ?? 0) + (size?.width ?? 999)).toBeLessThanOrEqual(320);
    }
    // six keep their own width where there is room
    expect((await box(page, "OTPField plain").boundingBox())?.width).toBe(44);
  });

  test("otp-field: right to left the first box is on the right, and the arrows follow", async ({ page }) => {
    await page.goto(app());
    const first = box(page, "OTPField mirrored");
    const second = box(page, "OTPField mirrored, character 2 of 6");
    expect((await first.boundingBox())?.x).toBeGreaterThan((await second.boundingBox())?.x ?? Number.POSITIVE_INFINITY);
    await first.focus();
    await page.keyboard.press("ArrowLeft");
    await expect(second).toBeFocused();
  });

  test.describe("with a finger", () => {
    test.use({ hasTouch: true });

    test("otp-field: a box is large enough, and typing does not zoom", async ({ page }) => {
      await page.goto(app());
      const plain = box(page, "OTPField plain");
      const size = await plain.boundingBox();
      expect(size?.width).toBeGreaterThanOrEqual(44);
      expect(size?.height).toBeGreaterThanOrEqual(44);
      expect(await plain.evaluate((node) => Number.parseFloat(getComputedStyle(node).fontSize))).toBeGreaterThanOrEqual(
        16,
      );
    });
  });

  test("otp-field: keeps its edges and dash with forced colors", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto(app());
    const plain = box(page, "OTPField plain");
    await expect(plain).toHaveCSS("border-top-style", "solid");
    await expect(plain).toHaveCSS("border-top-width", "1px");
    await plain.focus();
    await expect(plain).toHaveCSS("outline-style", "solid");
    const dash = wide(page).getByRole("separator");
    await expect(dash).toHaveCSS("border-top-width", "2px");
  });

  test("otp-field: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await expect(box(page, "OTPField plain")).toHaveCSS("transition-property", "none");
  });
});

test.describe("beside other components", () => {
  test("otp-field: a press on a Field's label focuses the first box", async ({ page }) => {
    await page.goto(app());
    await page.getByText("OTPField plain", { exact: true }).click();
    await expect(box(page, "OTPField plain")).toBeFocused();
  });

  test("otp-field: in a disabled Fieldset with no Field, every box is closed and looks it", async ({ page }) => {
    await page.goto(app());
    const places = await group(page, "OTPField closed").getByRole("textbox").all();
    expect(places).toHaveLength(6);
    for (const place of places) await expect(place).toBeDisabled();
    await expect(places[1] ?? page.locator("body")).toHaveCSS("opacity", "0.5");
  });

  test("otp-field: a Form sends a Field's code once it passes", async ({ page }) => {
    await page.goto(app());
    const send = page.getByRole("button", { name: "OTPField send" });
    const first = box(page, "OTPField door");
    await send.click();
    await expect(first).toBeFocused();
    await expect(first).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByText("OTPField missing")).toBeVisible();
    await page.keyboard.type("000000");
    await send.click();
    await expect(page.getByText("OTPField run out")).toBeVisible();
    await first.fill("424242");
    await send.click();
    await expect(page.getByText('OTPField sent {"door":"424242"}')).toBeVisible();
    await expect(first).not.toHaveAttribute("aria-invalid");
  });

  test("otp-field: a form of the browser's own gets the code under its name", async ({ page }) => {
    await page.goto(app());
    await page.getByRole("button", { name: "OTPField post" }).click();
    await expect(page.getByText("OTPField posted gate=123456")).toBeVisible();
  });
});

test.describe("security", () => {
  test("otp-field: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await box(page, "OTPField plain").focus();
      await page.keyboard.type("123456");
      await expect.poll(() => written(page, "OTPField plain")).toBe("123456");
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("otp-field: a hundred arrive quickly, and leave nothing behind", async ({ page }) => {
    await page.goto(app());
    const toggle = page.getByRole("button", { name: "OTPField hundred" });
    const before = await nodeCount(page);
    const start = Date.now();
    await toggle.press("Enter");
    await expect(box(page, "OTPField number 99")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    await toggle.press("Enter");
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
