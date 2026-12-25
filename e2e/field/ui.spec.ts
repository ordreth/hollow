import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { combobox, listbox, option, pageChecks, schemes, serious, standStill } from "../shared";

const field = "/__ui.html#/field";

standStill();
pageChecks(field);

const textbox = (page: Page, name: string) => page.getByRole("textbox", { name, exact: true });
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
// the text of everything that describes a control, in order
const description = (control: Locator) =>
  control.evaluate((element) =>
    (element.getAttribute("aria-describedby") ?? "")
      .split(" ")
      .filter(Boolean)
      .map((id) => document.getElementById(id)?.textContent),
  );
const examples = (page: Page) => page.locator("#examples");

test("field: a form that fails is accessible, light and dark", async ({ page }) => {
  await page.goto(field);
  for (const name of ["Subscribe", "Book the flight", "Create the team"]) await button(page, name).click();
  await textbox(page, "Username").fill("A");
  await expect(examples(page).locator('[data-part="field-error"]')).toHaveCount(6);
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    expect(await serious(new AxeBuilder({ page }).include("#examples"))).toEqual([]);
  }
});

test("field: a Select and a Combobox are accessible open inside it", async ({ page }) => {
  await page.goto(field);
  await button(page, "Book the flight").click();
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    for (const [name, popup] of [
      ["Seat", "select-popup"],
      ["Airport", "combobox-popup"],
    ] as const) {
      await combobox(page, name).press("ArrowDown");
      const open = `[data-part="${popup}"][data-open]`;
      await expect(page.locator(open)).toBeVisible();
      expect(await serious(new AxeBuilder({ page }).include(open))).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(page.locator(open)).toBeHidden();
      await expect(combobox(page, name)).toBeFocused();
    }
  }
});

test("field: the keys do what the gallery says", async ({ page }) => {
  await page.goto(field);
  const name = textbox(page, "Your name");
  const message = textbox(page, "Your message");
  const send = button(page, "Send it");
  const output = page.locator(".keyboard output");

  await name.press("Enter");
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute("aria-invalid", "true");
  expect(await description(name)).toEqual(["Sign it first."]);

  await name.fill("Ana");
  await expect(name).not.toHaveAttribute("aria-invalid");
  await page.keyboard.press("Tab");
  await expect(message).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(message).toHaveValue("\n");
  await expect(output).toBeEmpty();
  await page.keyboard.press("Tab");
  await expect(send).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(message).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(name).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(output).toHaveText("Sent, Ana.");
});

test("field: a required email says what is wrong, then sends", async ({ page }) => {
  await page.goto(field);
  const email = textbox(page, "Email");
  const output = examples(page).getByText(/^Subscribed/);

  await examples(page).getByText("Email", { exact: true }).click();
  await expect(email).toBeFocused();
  expect(await description(email)).toEqual(["One letter a month."]);

  await button(page, "Subscribe").click();
  await expect(email).toBeFocused();
  expect(await description(email)).toEqual(["One letter a month.", "Say where to send it."]);
  await email.fill("ana");
  await expect(page.getByText("That is not an email address yet.")).toBeVisible();
  await email.fill("ana@example.com");
  await expect(email).not.toHaveAttribute("aria-invalid");
  await button(page, "Subscribe").click();
  await expect(output).toHaveText("Subscribed: ana@example.com");
});

test("field: a textarea counts, and your own rule is asked at every change", async ({ page }) => {
  await page.goto(field);
  const bio = textbox(page, "Biography");
  await bio.fill("Deep.");
  await expect(page.getByText("5 of 160")).toBeVisible();

  const username = textbox(page, "Username");
  await username.fill("ab");
  await expect(page.getByText("Three letters or more.")).toBeVisible();
  await expect(username).toHaveAttribute("aria-invalid", "true");
  await username.fill("Abc");
  await expect(page.getByText("Small letters, digits and dashes only.")).toBeVisible();
  await username.fill("abc");
  await expect(page.getByText("That will do.")).toBeVisible();
  await expect(username).not.toHaveAttribute("aria-invalid");
});

test("field: what the server says is shown until the field changes", async ({ page }) => {
  await page.goto(field);
  const team = textbox(page, "Team name");
  await button(page, "Create the team").click();
  await expect(page.getByText("That name is taken.")).toBeVisible();
  await expect(team).toBeFocused();
  await expect(team).toHaveAttribute("aria-invalid", "true");
  await team.fill("cavers");
  await expect(page.getByText("That name is taken.")).toBeHidden();
  await button(page, "Create the team").click();
  await expect(page.getByText("Created: cavers")).toBeVisible();
});

test("field: a Select and a Combobox are named, described, checked and sent", async ({ page }) => {
  await page.goto(field);
  const seat = combobox(page, "Seat");
  const airport = combobox(page, "Airport");
  const book = button(page, "Book the flight");

  // the label of a Select focuses it without opening it
  await examples(page).getByText("Seat", { exact: true }).click();
  await expect(seat).toBeFocused();
  await expect(listbox(page)).toBeHidden();
  await examples(page).getByText("Airport", { exact: true }).click();
  await expect(airport).toBeFocused();
  expect(await description(seat)).toEqual(["Free on every flight."]);
  expect(await description(airport)).toEqual(["Type to narrow the list."]);

  await book.click();
  await expect(seat).toBeFocused();
  for (const control of [seat, airport]) await expect(control).toHaveAttribute("aria-invalid", "true");
  expect(await description(seat)).toEqual(["Free on every flight.", "Pick a seat."]);
  expect(await description(airport)).toEqual(["Type to narrow the list.", "Pick an airport."]);

  await seat.press("Enter");
  await option(page, "Aisle").click();
  await expect(seat).not.toHaveAttribute("aria-invalid");
  await airport.pressSequentially("lis");
  await option(page, "Lisbon").click();
  await expect(airport).not.toHaveAttribute("aria-invalid");
  await book.click();
  await expect(page.getByText("Aisle seat to Lisbon")).toBeVisible();
});

test("field: a disabled Fieldset disables its fields", async ({ page }) => {
  await page.goto(field);
  await expect(page.getByRole("group", { name: "Billing address" })).toBeVisible();
  await expect(textbox(page, "Street")).toBeEnabled();
  await page.getByRole("checkbox", { name: "Bill the delivery address" }).check();
  for (const name of ["Street", "Postcode"]) await expect(textbox(page, name)).toBeDisabled();
});

test("field: the states are what they say", async ({ page }) => {
  await page.goto(field);
  await expect(textbox(page, "Empty")).toHaveValue("");
  await expect(textbox(page, "Filled")).toHaveValue("Stalactite");
  await expect(textbox(page, "Read only")).toHaveAttribute("readonly");
  await expect(textbox(page, "Disabled")).toBeDisabled();
  await expect(textbox(page, "Invalid")).toHaveAttribute("aria-invalid", "true");
  expect(await description(textbox(page, "Invalid"))).toEqual(["Something is off."]);
});

test("field: the playground puts any control in the field", async ({ page }) => {
  await page.goto(field);
  const stage = page.locator(".field-stage");
  const lamp = (name: string) => stage.locator(".field-lamps li", { hasText: `data-${name}` });
  const send = button(page, "Send the answer");
  const choose = async (label: string, value: string) => {
    await combobox(page, label).press("Enter");
    await option(page, value).click();
  };
  const answer = {
    input: textbox(page, "Favourite cave"),
    textarea: textbox(page, "Favourite cave"),
    select: combobox(page, "Favourite cave"),
    combobox: combobox(page, "Favourite cave"),
  };

  const written = {
    input: "<Field.Input",
    textarea: "<Field.Textarea",
    select: "<Select.Root",
    combobox: "<Combobox.Root",
  };

  for (const kind of ["input", "textarea", "select", "combobox"] as const) {
    await choose("Control", kind);
    const control = answer[kind];
    await send.click();
    await expect(control).toHaveAttribute("aria-invalid", "true");
    await expect(control).toBeFocused();
    await expect(lamp("invalid")).toHaveAttribute("data-on");
    if (kind === "input" || kind === "textarea") await control.fill("Mammoth");
    else {
      await control.press("ArrowDown");
      await option(page, "Mammoth").click();
    }
    await expect(lamp("filled")).toHaveAttribute("data-on");
    await send.click();
    await expect(stage.locator("output")).toHaveText("Sent: Mammoth");
    await expect(page.getByRole("region", { name: "Code for the playground" })).toContainText(written[kind]);
  }

  await page.getByRole("switch", { name: "Disabled" }).check();
  await expect(answer.combobox).toBeDisabled();
  await page.getByRole("switch", { name: "Disabled" }).uncheck();
  await page.getByRole("switch", { name: "Description" }).uncheck();
  await expect(stage.locator('[data-part="field-description"]')).toHaveCount(0);
  await page.getByRole("switch", { name: "Surface" }).uncheck();
  await expect(stage.locator('[data-part="field-root"]')).toHaveAttribute("data-bare");

  await choose("Control", "input");
  await choose("Validate", "onBlur");
  // leaving a field that was never changed says nothing, even if it is required
  await answer.input.focus();
  await answer.input.blur();
  await expect(lamp("touched")).toHaveAttribute("data-on");
  await expect(lamp("invalid")).not.toHaveAttribute("data-on");
  await answer.input.fill("x");
  await answer.input.fill("");
  await answer.input.blur();
  await expect(lamp("invalid")).toHaveAttribute("data-on");
});

test("field: the anatomy's specimen drives its layers", async ({ page }) => {
  await page.goto(field);
  const specimen = textbox(page, "Specimen email");
  const surface = page.locator('.exploder-world [data-part="field-input"]');
  await specimen.fill("echo");
  await expect(surface).toHaveText("echo");
  await expect(surface).toHaveAttribute("data-invalid");
  await expect(specimen).toHaveAttribute("aria-invalid", "true");
  expect(await description(specimen)).toEqual(["We answer there.", "An address needs an @."]);
  await specimen.fill("echo@cave.example");
  await expect(surface).not.toHaveAttribute("data-invalid");
});

test.describe("touch", () => {
  test.use({ hasTouch: true });

  test("field: a tap on a label reaches its control, and choices work by touch", async ({ page }) => {
    await page.goto(field);
    await examples(page).getByText("Email", { exact: true }).tap();
    await expect(textbox(page, "Email")).toBeFocused();

    await combobox(page, "Seat").tap();
    await option(page, "Window").tap();
    await expect(combobox(page, "Seat")).toHaveText("Window");
    await combobox(page, "Airport").tap();
    await combobox(page, "Airport").pressSequentially("rec");
    await option(page, "Recife").tap();
    await button(page, "Book the flight").tap();
    await expect(page.getByText("Window seat to Recife")).toBeVisible();
  });
});
