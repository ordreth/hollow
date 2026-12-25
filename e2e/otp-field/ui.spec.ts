import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { combobox, option, pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/otp-field";

standStill();
pageChecks(path);

const box = (page: Page, name: string) => page.getByRole("textbox", { name, exact: true });
/** The boxes of the field with this label. */
const boxes = (page: Page, name: string) => page.getByRole("group", { name, exact: true }).getByRole("textbox");
const written = (page: Page, name: string) =>
  boxes(page, name).evaluateAll((inputs) => inputs.map((input) => (input as HTMLInputElement).value || "_").join(""));
const form = (page: Page) => page.locator('form:has([data-part="otp-field-root"])');

/** Copied as a person would, so that the paste is the browser's own. */
async function copy(page: Page, text: string) {
  await page.evaluate((value) => {
    const area = document.body.appendChild(document.createElement("textarea"));
    area.value = value;
    area.select();
  }, text);
  await page.keyboard.press("ControlOrMeta+c");
  await page.evaluate(() => document.body.lastElementChild?.remove());
}

test("otp-field: every box has a name of its own", async ({ page }) => {
  await page.goto(path);
  await expect(box(page, "Lamp code")).toBeVisible();
  const names = await page
    .locator('input[data-part="otp-field-input"]')
    .evaluateAll((inputs) =>
      (inputs as HTMLInputElement[]).map((input) => input.ariaLabel ?? input.labels?.[0]?.textContent ?? ""),
    );
  expect(names.length).toBeGreaterThan(50);
  expect(names).not.toContain("");
  expect(new Set(names).size).toBe(names.length);
  await expect(box(page, "Lamp code, character 6 of 6")).toBeVisible();
});

test("otp-field: a form that fails is accessible and says so on every box, light and dark", async ({ page }) => {
  await page.goto(path);
  await page.getByRole("button", { name: "Open the gate" }).click();
  await expect(page.getByText("Enter the code.")).toBeVisible();
  await expect(box(page, "Gate code")).toBeFocused();
  for (const place of await boxes(page, "Gate code").all()) await expect(place).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByRole("group", { name: "Gate code", exact: true })).toHaveAccessibleDescription(
    "Enter the code.",
  );
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    expect(await serious(new AxeBuilder({ page }).include("#examples"))).toEqual([]);
  }
});

test("otp-field: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const at = async (place: number) =>
    expect(box(page, place === 1 ? "Tunnel code" : `Tunnel code, character ${place} of 6`)).toBeFocused();
  const to = async (key: string, value: string, place: number) => {
    await page.keyboard.press(key);
    await expect.poll(() => written(page, "Tunnel code"), key).toBe(value);
    await at(place);
  };

  // one Tab stop: out of it backwards from the first box, and in again at the first empty one
  await box(page, "Tunnel code").focus();
  await page.keyboard.press("Shift+Tab");
  await expect(page.locator('[data-part="otp-field-input"]:focus')).toHaveCount(0);
  await page.keyboard.press("Tab");
  await at(5);

  await to("End", "4815__", 5);
  await to("Home", "4815__", 1);
  await to("ArrowDown", "4815__", 5);
  await to("ArrowUp", "4815__", 1);
  await to("ArrowRight", "4815__", 2);
  await to("ArrowLeft", "4815__", 1);
  await to("9", "9815__", 2);
  await to("a", "9815__", 2);
  await to("Delete", "915___", 2);
  await to("Backspace", "95____", 1);
  await to("End", "95____", 3);
  // no further than the first empty box
  await to("ArrowRight", "95____", 3);
  await to("Backspace", "9_____", 2);
  await to("ControlOrMeta+Backspace", "______", 1);

  await copy(page, "16 23-42");
  await box(page, "Tunnel code").focus();
  await to("ControlOrMeta+v", "162342", 6);
});

test("otp-field: Enter sends the form, and a code that is complete sends itself", async ({ page }) => {
  await page.goto(path);
  const said = form(page).locator("output");
  await box(page, "Gate code").focus();
  await page.keyboard.type("12");
  await expect(page.getByText("The code has six digits.")).toHaveCount(0);
  await page.keyboard.press("Enter");
  await expect(page.getByText("The code has six digits.")).toBeVisible();

  await page.keyboard.press("ControlOrMeta+Backspace");
  await page.keyboard.type("000000");
  await expect(page.getByText("That code has run out.")).toBeVisible();
  await expect(said).toHaveText("");

  await page.keyboard.press("ControlOrMeta+Backspace");
  await page.keyboard.type("314159");
  await expect(said).toHaveText("The gate opens for 314159.");
});

test("otp-field: a code filled in by the phone is spread over the boxes", async ({ page }) => {
  await page.goto(path);
  const first = box(page, "Lamp code");
  await expect(first).toHaveAttribute("autocomplete", "one-time-code");
  await expect(first).toHaveAttribute("inputmode", "numeric");
  // autofill writes the whole code into one box at once
  await first.fill("271828");
  await expect.poll(() => written(page, "Lamp code")).toBe("271828");
  await expect(page.getByText("0 to go.")).toBeVisible();
});

test("otp-field: a pointer goes to the box it presses, or to the first empty one", async ({ page }) => {
  await page.goto(path);
  await box(page, "Lamp code, character 5 of 6").click();
  await expect(box(page, "Lamp code")).toBeFocused();
  await page.keyboard.type("123");
  await box(page, "Lamp code, character 2 of 6").click();
  await page.keyboard.type("7");
  await expect.poll(() => written(page, "Lamp code")).toBe("173___");
  // the words go to the field too
  await page.getByText("Vault key", { exact: true }).click();
  await expect(box(page, "Vault key")).toBeFocused();
});

test.describe("with a finger", () => {
  test.use({ hasTouch: true });

  test("otp-field: a tap starts at the first empty box", async ({ page }) => {
    await page.goto(path);
    await box(page, "Lamp code, character 6 of 6").tap();
    await expect(box(page, "Lamp code")).toBeFocused();
  });
});

test("otp-field: letters are capitals, and the dash of a pasted key is left out", async ({ page }) => {
  await page.goto(path);
  await copy(page, "ab12-cd34");
  await box(page, "Vault key").focus();
  await page.keyboard.press("ControlOrMeta+v");
  await expect.poll(() => written(page, "Vault key")).toBe("AB12CD34");
});

test("otp-field: a PIN is kept from view until asked for", async ({ page }) => {
  await page.goto(path);
  const pin = boxes(page, "Locker PIN");
  // a password box has no role of its own
  const hidden = page.getByRole("group", { name: "Locker PIN", exact: true }).locator('input[type="password"]');
  await expect(hidden).toHaveCount(4);
  await page.getByRole("button", { name: "Show the PIN" }).click();
  await expect(page.getByRole("button", { name: "Show the PIN" })).toHaveAttribute("aria-pressed", "true");
  await expect(hidden).toHaveCount(0);
  await expect(pin).toHaveCount(4);
  await expect.poll(() => written(page, "Locker PIN")).toBe("2718");
});

test("otp-field: the states are what they say", async ({ page }) => {
  await page.goto(path);
  await expect.poll(() => written(page, "Empty")).toBe("____");
  await expect.poll(() => written(page, "Half way")).toBe("16__");
  await expect(box(page, "Complete")).toHaveAttribute("data-complete");
  await expect(box(page, "Invalid")).toHaveAttribute("aria-invalid", "true");

  const readOnly = box(page, "Read only");
  await expect(readOnly).toHaveAttribute("readonly");
  await readOnly.focus();
  await page.keyboard.press("9");
  await page.keyboard.press("Backspace");
  await expect.poll(() => written(page, "Read only")).toBe("1414");
  await page.keyboard.press("ArrowRight");
  await expect(box(page, "Read only, character 2 of 4")).toBeFocused();

  for (const name of ["Disabled", "In a disabled group"])
    for (const place of await boxes(page, name).all()) await expect(place).toBeDisabled();
});

test("otp-field: the playground takes, strips and opens it", async ({ page }) => {
  await page.goto(path);
  const stage = page.locator(".otp-field-stage");
  const code = page.getByRole("region", { name: "Code for the playground" });
  const places = boxes(page, "Lock code");
  const choose = async (label: string, value: string) => {
    await combobox(page, label).press("Enter");
    await option(page, value).click();
  };
  const toggle = (name: string) => page.getByRole("switch", { name, exact: true });

  await expect(places).toHaveCount(6);
  await expect(stage.locator('[data-part="otp-field-separator"]')).toHaveCount(1);
  await choose("Boxes", "4");
  await expect(places).toHaveCount(4);
  await box(page, "Lock code").focus();
  await page.keyboard.press("End");
  await page.keyboard.type("41");
  await expect(stage).toHaveAttribute("data-open");
  await expect(code).toContainText('defaultValue="3141"');
  await expect(code).toContainText("length={4}");

  await choose("Takes", "alpha");
  await expect(stage).not.toHaveAttribute("data-open");
  await box(page, "Lock code").focus();
  await page.keyboard.type("1ab");
  await expect.poll(() => written(page, "Lock code")).toBe("ab__");
  await expect(code).toContainText('validationType="alpha"');

  await toggle("Separator").uncheck();
  await expect(stage.locator('[data-part="otp-field-separator"]')).toHaveCount(0);
  await expect(code).not.toContainText("Separator");
  await toggle("Masked").check();
  await expect(box(page, "Lock code")).toHaveAttribute("type", "password");
  await toggle("Surface").uncheck();
  await expect(box(page, "Lock code")).toHaveAttribute("data-bare");
  await expect(code).not.toContainText("otp-field.css");
  await toggle("Disabled").check();
  await expect(box(page, "Lock code")).toBeDisabled();
});

test("otp-field: the page stays inside a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto(path);
  await expect(box(page, "Vault key")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  // eight boxes and a dash are all there to be pressed
  for (const place of await boxes(page, "Vault key").all()) {
    const size = await place.boundingBox();
    expect(size?.width).toBeGreaterThanOrEqual(16);
    expect((size?.x ?? 0) + (size?.width ?? 999)).toBeLessThanOrEqual(320);
  }
});
