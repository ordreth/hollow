import { expect, type Locator, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

// what a field with no locale of its own writes depends on it
test.use({ locale: "en-US" });

const field = (page: Page, name: string) => page.getByRole("textbox", { name, exact: true });
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const group = (input: Locator) => input.locator('xpath=ancestor::*[@data-part="number-field-group"]');
const handle = (page: Page, text: string) =>
  page.locator('[data-part="number-field-scrub-area"]').filter({ hasText: text });

/** A locked pointer reports made-up movement when it is driven by a test: refuse the lock, as a browser may. */
const refusePointerLock = (page: Page) =>
  page.addInitScript(() => {
    Element.prototype.requestPointerLock = () => Promise.reject(new Error("refused"));
  });

/** Drags from the middle of an element, that far to the right. */
async function drag(target: Locator, by: number) {
  await target.evaluate((element) => element.scrollIntoView({ block: "center" }));
  const box = await target.boundingBox();
  if (!box) throw new Error("not there");
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  const { mouse } = target.page();
  await mouse.move(x, y);
  await mouse.down();
  await mouse.move(x + by, y, { steps: 4 });
  await mouse.up();
}

test.describe("style", () => {
  test("number-field: takes the tokens, and an invalid one is marked", async ({ page }) => {
    await page.goto(app("&app=accent"));
    const plain = field(page, "NumberField plain");
    await plain.focus();
    await expect(group(plain)).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    await expect(group(plain)).toHaveCSS("outline-style", "solid");
    // one ring is enough
    await expect(plain).toHaveCSS("outline-style", "none");

    await button(page, "NumberField send").click();
    await expect(field(page, "NumberField depth")).toHaveCSS("border-top-color", "rgb(185, 28, 28)");
  });

  test("number-field: its edge is darker than the border token", async ({ page }) => {
    await page.goto(app());
    const edge = await group(field(page, "NumberField plain")).evaluate(
      (node) => getComputedStyle(node).borderTopColor,
    );
    expect(edge).not.toBe("rgb(212, 212, 216)");
  });

  test("number-field: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(group(field(page, "NumberField plain"))).toHaveCSS("background-color", "rgb(28, 28, 31)");
  });

  test("number-field: the app's classes win", async ({ page }) => {
    await page.goto(app());
    const restyled = field(page, "NumberField restyled");
    await expect(group(restyled)).toHaveCSS("border-top-left-radius", "0px");
    await expect(restyled).toHaveCSS("text-align", "left");
    await expect(field(page, "NumberField plain")).toHaveCSS("text-align", "center");
  });

  test("number-field: draws a sign in a button that has none", async ({ page }) => {
    await page.goto(app());
    const sign = (name: string) => button(page, name).evaluate((node) => getComputedStyle(node, "::before").content);
    expect(await sign("NumberField plain more")).toBe('"+"');
    expect(await sign("NumberField plain less")).toBe('"−"');
  });

  test("number-field: stays inside a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    const wordy = page.getByRole("textbox", { name: /^NumberField with_a_very_long/ });
    const box = await group(wordy).boundingBox();
    expect((box?.x ?? 0) + (box?.width ?? 999)).toBeLessThanOrEqual(320);
    const label = await page.getByText(/^NumberField with_a_very_long/).boundingBox();
    expect((label?.x ?? 0) + (label?.width ?? 999)).toBeLessThanOrEqual(320);
  });

  test("number-field: right to left the buttons change sides", async ({ page }) => {
    await page.goto(app());
    const less = await button(page, "NumberField mirrored less").boundingBox();
    const more = await button(page, "NumberField mirrored more").boundingBox();
    expect(less?.x).toBeGreaterThan(more?.x ?? Number.POSITIVE_INFINITY);
  });

  test("number-field: without a locale it writes as the browser does", async ({ page }) => {
    await page.goto(app());
    await expect(field(page, "NumberField native")).toHaveValue("1,234.5");
    await expect(field(page, "NumberField brazil")).toHaveValue("1.234,5");
  });

  test.describe("with a finger", () => {
    test.use({ hasTouch: true });

    test("number-field: what is pressed is larger, and typing does not zoom", async ({ page }) => {
      await page.goto(app());
      const more = await button(page, "NumberField plain more").boundingBox();
      expect(more?.width).toBeGreaterThanOrEqual(44);
      expect(more?.height).toBeGreaterThanOrEqual(44);
      await expect(field(page, "NumberField plain")).toHaveCSS("font-size", "16px");
      // a finger on the handle drags the number, not the page
      await expect(handle(page, "NumberField drag")).toHaveCSS("touch-action", "none");
    });
  });

  test("number-field: keeps its edge and signs with forced colors", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto(app());
    const plain = field(page, "NumberField plain");
    await expect(group(plain)).toHaveCSS("border-top-style", "solid");
    await expect(group(plain)).toHaveCSS("border-top-width", "1px");
    await plain.focus();
    await expect(group(plain)).toHaveCSS("outline-style", "solid");
  });

  test("number-field: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await expect(group(field(page, "NumberField plain"))).toHaveCSS("transition-property", "none");
    await expect(button(page, "NumberField plain more")).toHaveCSS("transition-property", "none");
  });
});

test.describe("beside other components", () => {
  test("number-field: in a disabled Fieldset with no Field, the surface stops the drag", async ({ page }) => {
    await refusePointerLock(page);
    await page.goto(app());
    const closed = field(page, "NumberField closed");
    await expect(closed).toBeDisabled();
    await drag(handle(page, "NumberField closed handle"), 30);
    await expect(closed).toHaveValue("40");
    // the same drag, where nothing forbids it
    await drag(handle(page, "NumberField drag"), 30);
    await expect(field(page, "NumberField drag")).toHaveValue("70");
  });

  test("number-field: a Form sends a Field's number once it passes", async ({ page }) => {
    await page.goto(app());
    const send = button(page, "NumberField send");
    const depth = field(page, "NumberField depth");
    await send.click();
    await expect(depth).toBeFocused();
    await expect(page.getByText("NumberField too deep")).toBeVisible();
    await depth.fill("12,5");
    await send.click();
    await expect(page.getByText('NumberField sent {"depth":12.5}')).toBeVisible();
  });

  test("number-field: a form of the browser's own gets the number, not the text", async ({ page }) => {
    await page.goto(app());
    await expect(field(page, "NumberField weight")).toHaveValue("1.234,5");
    await button(page, "NumberField post").click();
    await expect(page.getByText("NumberField posted weight=1234.5")).toBeVisible();
  });
});

test.describe("security", () => {
  test("number-field: works under default-src 'self' and calls nobody", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      await button(page, "NumberField plain more").click();
      await expect(field(page, "NumberField plain")).toHaveValue("41");
      // the pointer drawn while it is locked is put in the body and placed by script
      await handle(page, "NumberField drag").hover();
      await page.mouse.down();
      await expect(page.locator('[data-part="number-field-scrub-area-cursor"]')).toBeVisible();
      await page.mouse.up();
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("number-field: two hundred arrive quickly, and leave nothing behind", async ({ page }) => {
    await page.goto(app());
    const toggle = button(page, "NumberField two hundred");
    const before = await nodeCount(page);
    const start = Date.now();
    await toggle.press("Enter");
    await expect(field(page, "NumberField number 199")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    await toggle.press("Enter");
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
