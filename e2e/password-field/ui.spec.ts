import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { combobox, option, pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/password-field";

standStill();
pageChecks(path);

const input = (page: Page, label: string) => page.getByLabel(label, { exact: true });
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const hidden = (page: Page, label: string) => expect(input(page, label)).toHaveAttribute("type", "password");
const shown = (page: Page, label: string) => expect(input(page, label)).toHaveAttribute("type", "text");

test("password-field: a form that fails is accessible, light and dark", async ({ page }) => {
  await page.goto(path);
  await button(page, "Sign in").click();
  await expect(page.getByText("The gate needs a password.")).toBeVisible();
  await button(page, "Show password").click();
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    expect(await serious(new AxeBuilder({ page }).include("#examples"))).toEqual([]);
  }
});

test("password-field: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const word = input(page, "Secret word");
  const eye = button(page, "Show the secret word");

  // Tab: the input, then the toggle, and back
  await word.focus();
  await page.keyboard.press("Tab");
  await expect(eye).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(word).toBeFocused();

  // on the toggle
  await page.keyboard.press("Tab");
  await page.keyboard.press("Space");
  await shown(page, "Secret word");
  await expect(eye).toHaveAttribute("aria-pressed", "true");
  await expect(eye).toBeFocused();
  await page.keyboard.press("Enter");
  await hidden(page, "Secret word");

  // Enter in the input sends the form, not the toggle, and hides what was shown
  await page.keyboard.press("Space");
  await shown(page, "Secret word");
  await word.fill("mellon");
  await word.press("Enter");
  await expect(page.getByText("The door opens.")).toBeVisible();
  await hidden(page, "Secret word");

  // paste, hidden and shown
  await input(page, "Caver name").fill("rope and lamp");
  await input(page, "Caver name").press("ControlOrMeta+a");
  await page.keyboard.press("ControlOrMeta+c");
  await word.fill("");
  await word.press("ControlOrMeta+v");
  await expect(word).toHaveValue("rope and lamp");
  await eye.click();
  await word.press("ControlOrMeta+a");
  await word.press("ControlOrMeta+v");
  await expect(word).toHaveValue("rope and lamp");
});

test("password-field: a press on the toggle leaves the caret where it was", async ({ page }) => {
  await page.goto(path);
  const password = input(page, "Password");
  await password.fill("stalagmite");
  await password.evaluate((element: HTMLInputElement) => element.setSelectionRange(3, 3));
  await button(page, "Show password").click();
  await shown(page, "Password");
  await expect(password).toBeFocused();
  await page.keyboard.type("X");
  await expect(password).toHaveValue("staXlagmite");
  await button(page, "Show password").click();
  await hidden(page, "Password");
  await expect(password).toBeFocused();
});

test("password-field: signing in checks it, sends it and hides it", async ({ page }) => {
  await page.goto(path);
  const password = input(page, "Password");
  await expect(password).toHaveAttribute("autocomplete", "current-password");
  await expect(input(page, "Caver name")).toHaveAttribute("autocomplete", "username");

  await input(page, "Caver name").fill("ada");
  await button(page, "Show password").click();
  await expect(password).toHaveAttribute("autocomplete", "off");
  await button(page, "Sign in").click();
  await expect(password).toBeFocused();
  await expect(password).toHaveAttribute("aria-invalid", "true");
  await expect(password).toHaveAccessibleDescription("The gate needs a password.");
  await hidden(page, "Password");
  await expect(password).toHaveAttribute("autocomplete", "current-password");

  await password.fill("zzq-under-the-hill");
  await button(page, "Show password").click();
  await button(page, "Sign in").click();
  await expect(page.getByText("Signed in, ada.")).toBeVisible();
  await hidden(page, "Password");
  // typed, and nowhere in the markup
  expect(await page.content()).not.toContain("zzq-under-the-hill");
});

test("password-field: a new one is measured and checked", async ({ page }) => {
  await page.goto(path);
  const chosen = input(page, "A new password");
  const meter = page.getByRole("meter", { name: "Strength of the new password" });
  await expect(chosen).toHaveAttribute("autocomplete", "new-password");
  await chosen.pressSequentially("abc");
  await expect(meter).toHaveJSProperty("value", 1);
  await button(page, "Change the lock").click();
  await expect(page.getByText("Twelve characters or more.", { exact: true })).toBeVisible();
  await chosen.fill("Abc1! a longer one");
  await expect(meter).toHaveJSProperty("value", 4);
  await button(page, "Change the lock").click();
  await expect(page.getByText("Lock changed.")).toBeVisible();
});

test("password-field: two show together, and are compared", async ({ page }) => {
  await page.goto(path);
  await button(page, "Show both, from passphrase").click();
  await shown(page, "Passphrase");
  await shown(page, "Passphrase again");
  await expect(button(page, "Show both, from passphrase again")).toHaveAttribute("aria-pressed", "true");

  await input(page, "Passphrase").fill("one cave");
  await input(page, "Passphrase again").fill("two caves");
  await button(page, "Compare").click();
  await hidden(page, "Passphrase");
  await hidden(page, "Passphrase again");
  await expect(page.getByText("The two differ.")).toBeVisible();

  await input(page, "Passphrase again").fill("one cave");
  await button(page, "Compare").click();
  await expect(page.getByText("They match.")).toBeVisible();
});

test("password-field: words can stand where the eye was", async ({ page }) => {
  await page.goto(path);
  const toggle = button(page, "Show PIN");
  await expect(toggle).toHaveText("Show");
  await toggle.click();
  await expect(toggle).toHaveText("Hide");
  await shown(page, "Locker PIN");
});

test("password-field: the states are what they say", async ({ page }) => {
  await page.goto(path);
  await hidden(page, "Hidden");
  await shown(page, "Shown");
  await expect(button(page, "Reveal, shown")).toHaveAttribute("aria-pressed", "true");
  await expect(input(page, "Invalid")).toHaveAttribute("aria-invalid", "true");
  for (const [label, name] of [
    ["Disabled alone", "Reveal, disabled alone"],
    ["In a disabled group", "Reveal, in a disabled group"],
  ] as const) {
    await expect(input(page, label)).toBeDisabled();
    await expect(button(page, name)).toBeDisabled();
  }
});

test("password-field: the playground counts, shows and strips it", async ({ page }) => {
  await page.goto(path);
  const stage = page.locator(".password-field-stage");
  const code = page.getByRole("region", { name: "Code for the playground" });
  const vault = input(page, "Vault password");
  const toggle = (name: string) => page.getByRole("switch", { name, exact: true });

  await vault.fill("zzq-amethyst");
  await expect(stage.locator(".password-field-vein [data-on]")).toHaveCount(12);
  await expect(stage.locator("output")).toHaveText("12 characters");
  await expect(code).not.toContainText("zzq-amethyst");

  // the toggle and the switch say the same thing
  await button(page, "Show the vault password").click();
  await expect(toggle("Revealed")).toBeChecked();
  await expect(code).toContainText("defaultRevealed");
  await toggle("Revealed").uncheck();
  await hidden(page, "Vault password");

  await combobox(page, "autoComplete").press("Enter");
  await option(page, "new-password").click();
  await expect(vault).toHaveAttribute("autocomplete", "new-password");
  await expect(code).toContainText('autoComplete="new-password"');

  await toggle("Icons").uncheck();
  await expect(stage.locator('[data-part="password-field-indicator"]')).toHaveCount(0);
  await expect(code).not.toContainText("password-field/icons");
  await toggle("Read only").check();
  await expect(vault).toHaveAttribute("readonly");
  await toggle("Disabled").check();
  await expect(vault).toBeDisabled();
  await expect(button(page, "Show the vault password")).toBeDisabled();
  await toggle("Surface").uncheck();
  await expect(vault).toHaveAttribute("data-bare");
  await expect(code).not.toContainText("password-field.css");
});

test("password-field: the anatomy's specimen drives its layers", async ({ page }) => {
  await page.goto(path);
  const world = page.locator(".exploder-world");
  await input(page, "Specimen password").fill("abc");
  await expect(world.locator('[data-part="password-field-input"]')).toHaveText("•••");
  await button(page, "Show the specimen").click();
  await expect(world.locator('[data-part="password-field-input"]')).toHaveText("×××");
  await expect(world.locator(".aria")).toContainText('type="text"');
});

test.describe("touch", () => {
  test.use({ hasTouch: true });

  test("password-field: a tap shows it, and a focused input keeps the focus", async ({ page }) => {
    await page.goto(path);
    await button(page, "Show password").tap();
    await shown(page, "Password");
    await input(page, "Password").tap();
    await button(page, "Show password").tap();
    await hidden(page, "Password");
    await expect(input(page, "Password")).toBeFocused();
  });
});
