import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { combobox, option, pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/number-field";

// what is written depends on it, where an example names no locale of its own
test.use({ locale: "en-US" });
standStill();
pageChecks(path);

const field = (page: Page, name: string) => page.getByRole("textbox", { name, exact: true });
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const form = (page: Page) => page.locator('form:has([data-part="number-field-root"])');

/** A locked pointer reports made-up movement when it is driven by a test: refuse the lock, as a browser may. */
const refusePointerLock = (page: Page) =>
  page.addInitScript(() => {
    Element.prototype.requestPointerLock = () => Promise.reject(new Error("refused"));
  });

/** The middle of an element, once it is where the pointer can reach it. */
async function centre(target: Locator) {
  await target.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  const box = await target.boundingBox();
  if (!box) throw new Error("not there");
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}

test("number-field: a form that fails is accessible, light and dark", async ({ page }) => {
  await page.goto(path);
  await button(page, "Book the party").click();
  await expect(page.getByText("Say how many.")).toBeVisible();
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    expect(await serious(new AxeBuilder({ page }).include("#examples"))).toEqual([]);
  }
});

test("number-field: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const depth = field(page, "Shaft depth");
  const to = async (key: string, value: string) => {
    await page.keyboard.press(key);
    await expect(depth, key).toHaveValue(value);
  };

  // Tab: past the buttons, and back
  await field(page, "In a disabled group").scrollIntoViewIfNeeded();
  await depth.focus();
  await page.keyboard.press("Shift+Tab");
  await expect(depth).not.toBeFocused();
  await page.keyboard.press("Tab");
  await expect(depth).toBeFocused();

  await to("ArrowUp", "51");
  await to("ArrowDown", "50");
  await to("Shift+ArrowUp", "60");
  await to("Shift+ArrowDown", "50");
  await to("Alt+ArrowUp", "50.1");
  await to("Alt+ArrowDown", "50");
  await to("End", "100");
  await to("Home", "0");

  // digits are typed, a letter and a sign below zero are refused
  await depth.press("ControlOrMeta+a");
  await page.keyboard.type("4a-2");
  await expect(depth).toHaveValue("42");

  const cavers = field(page, "Cavers");
  await cavers.focus();
  await page.keyboard.type("4");
  await page.keyboard.press("Enter");
  await expect(form(page).locator("output")).toHaveText("Booked for 4");
});

test("number-field: a button steps, repeats while held, and gives up at an end", async ({ page }) => {
  await page.goto(path);
  const lamps = field(page, "Lamps");
  const more = button(page, "One lamp more");
  await more.click();
  await expect(lamps).toHaveValue("5");
  // the input has the focus, so that the arrows go on from there
  await expect(lamps).toBeFocused();

  const point = await centre(more);
  await page.mouse.move(point.x, point.y);
  await page.mouse.down();
  await expect.poll(async () => Number(await lamps.inputValue())).toBeGreaterThan(8);
  await page.mouse.up();

  const rope = field(page, "Rope in metres");
  await button(page, "More rope").click();
  await button(page, "More rope").click();
  await expect(rope).toHaveValue("60");
  await expect(button(page, "More rope")).toBeDisabled();
  await expect(button(page, "Less rope")).toBeEnabled();
  // a typed number stays until it is stepped, then lands on a five
  await rope.fill("7");
  await rope.press("ArrowUp");
  await expect(rope).toHaveValue("10");
});

test("number-field: the locale writes and reads it, and the number stays one", async ({ page }) => {
  await page.goto(path);
  const price = field(page, "Price in reais");
  // the space after R$ does not break
  await expect(price).toHaveValue(/^R\$\s1\.234,50$/);
  await price.press("ArrowUp");
  await expect(price).toHaveValue(/^R\$\s1\.235,50$/);
  await price.fill("99,9");
  await expect(page.getByText("The number itself: 99.9")).toBeVisible();
  await price.blur();
  await expect(price).toHaveValue(/^R\$\s99,90$/);

  const humidity = field(page, "Humidity");
  await humidity.press("ArrowUp");
  await expect(humidity).toHaveValue("86%");
});

test("number-field: a press on the label focuses the input, and holding it locks the pointer", async ({ page }) => {
  await page.goto(path);
  const label = page.locator('[data-part="number-field-scrub-area"]').filter({ hasText: "Angle of the drill" });
  const cursor = page.locator('[data-part="number-field-scrub-area-cursor"]');
  const from = await centre(label);
  await page.mouse.click(from.x, from.y);
  await expect(field(page, "↔ Angle of the drill")).toBeFocused();
  await expect(field(page, "↔ Angle of the drill")).toHaveValue("45");

  await page.mouse.down();
  await expect(label).toHaveAttribute("data-scrubbing");
  // Safari has no pointer of ours: see Base UI's ScrubAreaCursor
  if (test.info().project.name === "chromium") await expect(cursor).toBeVisible();
  await page.mouse.up();
  await expect(label).not.toHaveAttribute("data-scrubbing");
  await expect(cursor).toHaveCount(0);
});

test("number-field: the label is dragged", async ({ page }) => {
  await refusePointerLock(page);
  await page.goto(path);
  const label = page.locator('[data-part="number-field-scrub-area"]').filter({ hasText: "Angle of the drill" });
  const from = await centre(label);
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(from.x + 20, from.y, { steps: 4 });
  await expect(field(page, "↔ Angle of the drill")).toHaveValue("65");
  await page.mouse.up();
});

test("number-field: a Field checks it and sends a number", async ({ page }) => {
  await page.goto(path);
  const cavers = field(page, "Cavers");
  const send = button(page, "Book the party");
  const booked = form(page).locator("output");
  await send.click();
  await expect(cavers).toBeFocused();
  await expect(cavers).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByText("Say how many.")).toBeVisible();

  await cavers.fill("40");
  await send.click();
  await expect(page.getByText("Eight at most.")).toBeVisible();
  await expect(booked).toHaveText("");

  await cavers.fill("3");
  await send.click();
  await expect(page.getByText("Cavers go in pairs.")).toBeVisible();
  await expect(cavers).toHaveAccessibleDescription("Two to eight. Cavers go in pairs.");

  await button(page, "One caver more").click();
  await send.click();
  await expect(booked).toHaveText("Booked for 4");
});

test("number-field: the states are what they say", async ({ page }) => {
  await page.goto(path);
  await expect(field(page, "Nothing yet")).toHaveValue("");
  await expect(button(page, "More, at the largest")).toBeDisabled();
  await expect(button(page, "Less, at the largest")).toBeEnabled();
  await expect(field(page, "Invalid")).toHaveAttribute("aria-invalid", "true");

  const readOnly = field(page, "Read only");
  await expect(readOnly).toHaveAttribute("readonly");
  await readOnly.press("ArrowUp");
  await expect(readOnly).toHaveValue("7");
  await expect(button(page, "More, read only")).toBeDisabled();

  for (const name of ["Disabled", "In a disabled group"]) {
    await expect(field(page, name)).toBeDisabled();
    await expect(button(page, `More, ${name.toLowerCase()}`)).toBeDisabled();
  }
});

test("number-field: the playground writes, steps and strips it", async ({ page }) => {
  await page.goto(path);
  const stage = page.locator(".number-field-stage");
  const code = page.getByRole("region", { name: "Code for the playground" });
  const cargo = field(page, "↔ Cargo");
  const choose = async (label: string, value: string) => {
    await combobox(page, label).press("Enter");
    await option(page, value).click();
  };
  const toggle = (name: string) => page.getByRole("switch", { name, exact: true });

  await expect(stage.locator(".number-field-ore [data-on]")).toHaveCount(35);
  await choose("Step", "10");
  await button(page, "More cargo").click();
  await expect(cargo).toHaveValue("45");
  await expect(stage.locator(".number-field-ore [data-on]")).toHaveCount(45);
  await expect(code).toContainText("defaultValue={45}");
  await expect(code).toContainText("step={10}");

  await choose("Written as", "currency");
  await expect(cargo).toHaveValue(/^R\$\s45,00$/);
  await choose("Locale", "de-DE");
  await expect(cargo).toHaveValue(/^45,00\s€$/);
  await expect(code).toContainText('currency: "EUR"');
  await choose("Written as", "unit");
  await choose("Locale", "en-US");
  await expect(cargo).toHaveValue("45 km");

  await toggle("Scrub area").uncheck();
  await expect(field(page, "Cargo")).toBeVisible();
  await expect(code).not.toContainText("ScrubArea");
  await toggle("Icons").uncheck();
  await expect(stage.locator('[data-part="number-field-icon"]')).toHaveCount(0);
  await expect(code).not.toContainText("number-field/icons");
  await toggle("Buttons").uncheck();
  await expect(stage.getByRole("button")).toHaveCount(0);
  await toggle("Read only").check();
  await expect(field(page, "Cargo")).toHaveAttribute("readonly");
  await toggle("Disabled").check();
  await expect(field(page, "Cargo")).toBeDisabled();
  await toggle("Surface").uncheck();
  await expect(stage.locator('[data-part="number-field-input"]')).toHaveAttribute("data-bare");
  await expect(code).not.toContainText("number-field.css");
});

test("number-field: the anatomy's specimen drives its layers", async ({ page }) => {
  await page.goto(path);
  await button(page, "One specimen more").click();
  await expect(field(page, "Specimen count")).toHaveValue("13");
  await expect(page.locator('.exploder-world [data-part="number-field-input"]')).toHaveText("13");
  await expect(page.locator(".exploder-world .aria")).toContainText('value="13"');
});

test.describe("touch", () => {
  test.use({ hasTouch: true });

  test("number-field: a tap steps once", async ({ page }) => {
    await page.goto(path);
    await button(page, "One lamp more").tap();
    await expect(field(page, "Lamps")).toHaveValue("5");
    await button(page, "One lamp fewer").tap();
    await expect(field(page, "Lamps")).toHaveValue("4");
  });

  test("number-field: a finger drags the label", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "only Chromium takes a made-up touch that moves");
    await page.goto(path);
    const label = page.locator('[data-part="number-field-scrub-area"]').filter({ hasText: "Angle of the drill" });
    const { x, y } = await centre(label);
    const touch = await page.context().newCDPSession(page);
    const send = (type: "touchStart" | "touchMove" | "touchEnd", at?: number) =>
      touch.send("Input.dispatchTouchEvent", { type, touchPoints: at === undefined ? [] : [{ x: at, y }] });
    await send("touchStart", x);
    for (let step = 1; step <= 4; step++) await send("touchMove", x + step * 5);
    await send("touchEnd");
    await expect(field(page, "↔ Angle of the drill")).toHaveValue("65");
  });
});
