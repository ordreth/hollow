import { expect, type Locator, type Page, test } from "@playwright/test";
import { app, nodeCount, violations } from "../shared";

const field = (page: Page, name: string) => page.getByLabel(name, { exact: true });
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const group = (input: Locator) => input.locator('xpath=ancestor::*[@data-part="password-field-group"]');
const drawn = (toggle: Locator, pseudo: "::before" | "::after") =>
  toggle.evaluate((node, which) => {
    const { content, rotate, borderTopStyle } = getComputedStyle(node, which);
    return { content, rotate, borderTopStyle };
  }, pseudo);

test.describe("style", () => {
  test("password-field: takes the tokens, and an invalid one is marked", async ({ page }) => {
    await page.goto(app("&app=accent"));
    const plain = field(page, "PasswordField plain");
    await plain.focus();
    await expect(group(plain)).toHaveCSS("outline-color", "rgb(1, 2, 3)");
    await expect(group(plain)).toHaveCSS("outline-style", "solid");
    // one ring is enough
    await expect(plain).toHaveCSS("outline-style", "none");

    await button(page, "PasswordField send").click();
    await expect(group(field(page, "PasswordField secret"))).toHaveCSS("border-top-color", "rgb(185, 28, 28)");
  });

  test("password-field: its edge is darker than the border token", async ({ page }) => {
    await page.goto(app());
    const edge = await group(field(page, "PasswordField plain")).evaluate(
      (node) => getComputedStyle(node).borderTopColor,
    );
    expect(edge).not.toBe("rgb(212, 212, 216)");
  });

  test("password-field: follows the app into the dark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(app("&app=follow"));
    await expect(group(field(page, "PasswordField plain"))).toHaveCSS("background-color", "rgb(28, 28, 31)");
  });

  test("password-field: the app's classes win", async ({ page }) => {
    await page.goto(app());
    const restyled = field(page, "PasswordField restyled");
    await expect(group(restyled)).toHaveCSS("border-top-left-radius", "0px");
    await expect(restyled).toHaveCSS("text-align", "right");
    await expect(button(page, "PasswordField restyled show")).toHaveCSS("border-top-right-radius", "0px");
  });

  test("password-field: draws an eye in an empty toggle, struck while shown", async ({ page }) => {
    await page.goto(app());
    const toggle = button(page, "PasswordField plain show");
    expect(await drawn(toggle, "::before")).toMatchObject({ content: '""', borderTopStyle: "solid" });
    expect((await drawn(toggle, "::after")).rotate).toBe("none");
    await toggle.click();
    expect((await drawn(toggle, "::after")).rotate).toBe("40deg");
    // one with an icon is left alone
    expect((await drawn(button(page, "PasswordField bare show"), "::before")).content).toBe("none");
  });

  test("password-field: stays inside a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(app());
    const wordy = page.getByLabel(/^PasswordField with_a_very_long.*all$/);
    const box = await group(wordy).boundingBox();
    expect((box?.x ?? 0) + (box?.width ?? 999)).toBeLessThanOrEqual(320);
    const label = await page.getByText(/^PasswordField with_a_very_long/).boundingBox();
    expect((label?.x ?? 0) + (label?.width ?? 999)).toBeLessThanOrEqual(320);
  });

  test("password-field: right to left the toggle changes sides", async ({ page }) => {
    await page.goto(app());
    const input = await field(page, "PasswordField mirrored").boundingBox();
    const toggle = await button(page, "PasswordField mirrored show").boundingBox();
    expect(toggle?.x).toBeLessThan(input?.x ?? 0);
  });

  test.describe("with a finger", () => {
    test.use({ hasTouch: true });

    test("password-field: the toggle is larger, and typing does not zoom", async ({ page }) => {
      await page.goto(app());
      const toggle = await button(page, "PasswordField plain show").boundingBox();
      expect(toggle?.width).toBeGreaterThanOrEqual(44);
      expect(toggle?.height).toBeGreaterThanOrEqual(44);
      await expect(field(page, "PasswordField plain")).toHaveCSS("font-size", "16px");
    });
  });

  test("password-field: keeps its edge and its eye with forced colors", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto(app());
    const plain = field(page, "PasswordField plain");
    await expect(group(plain)).toHaveCSS("border-top-style", "solid");
    await expect(group(plain)).toHaveCSS("border-top-width", "1px");
    expect((await drawn(button(page, "PasswordField plain show"), "::before")).borderTopStyle).toBe("solid");
    await plain.focus();
    await expect(group(plain)).toHaveCSS("outline-style", "solid");
  });

  test("password-field: reduced motion turns the CSS transitions off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(app());
    await expect(group(field(page, "PasswordField plain"))).toHaveCSS("transition-property", "none");
    await expect(button(page, "PasswordField plain show")).toHaveCSS("transition-property", "none");
  });
});

test.describe("beside other components", () => {
  test("password-field: a disabled Fieldset closes both, ours or the browser's", async ({ page }) => {
    await page.goto(app());
    for (const name of ["PasswordField closed", "PasswordField shut"]) {
      await expect(field(page, name)).toBeDisabled();
      await expect(button(page, `${name} show`)).toBeDisabled();
      await expect(group(field(page, name))).toHaveCSS("opacity", "0.5");
    }
  });

  test("password-field: a Form sends a Field's password once it is there, and hides it", async ({ page }) => {
    await page.goto(app());
    const send = button(page, "PasswordField send");
    const secret = field(page, "PasswordField secret");
    await button(page, "PasswordField secret show").click();
    await send.click();
    await expect(secret).toBeFocused();
    await expect(secret).toHaveAttribute("type", "password");
    await expect(page.getByText("PasswordField is needed")).toBeVisible();
    await secret.fill("mellon");
    await button(page, "PasswordField secret show").click();
    await send.click();
    await expect(page.getByText("PasswordField sent 6")).toBeVisible();
    await expect(secret).toHaveAttribute("type", "password");
  });

  test("password-field: a form of the browser's own gets it, and its reset hides it", async ({ page }) => {
    await page.goto(app());
    const key = field(page, "PasswordField key");
    await key.fill("open sesame");
    await button(page, "PasswordField key show").click();
    await button(page, "PasswordField post").click();
    await expect(page.getByText("PasswordField posted key=open+sesame")).toBeVisible();
    await expect(key).toHaveAttribute("type", "password");
    await button(page, "PasswordField key show").click();
    await button(page, "PasswordField reset").click();
    await expect(key).toHaveAttribute("type", "password");
    await expect(key).toHaveValue("");
  });
});

test.describe("security", () => {
  test("password-field: works under default-src 'self', and what is typed stays in the input", async ({ page }) => {
    const found = await violations(page, app(), async () => {
      const plain = field(page, "PasswordField plain");
      await plain.fill("zzq-under-the-hill");
      await button(page, "PasswordField plain show").click();
      await expect(plain).toHaveAttribute("type", "text");
      await expect(plain).toHaveValue("zzq-under-the-hill");
      expect(await page.content()).not.toContain("zzq-under-the-hill");
    });
    expect(found).toEqual({ outside: [], violation: null });
  });
});

// @speed runs by itself, after the rest: next to other browsers it would time the machine
test.describe("performance", { tag: "@speed" }, () => {
  test("password-field: two hundred arrive quickly, and leave nothing behind", async ({ page }) => {
    await page.goto(app());
    const toggle = button(page, "PasswordField two hundred");
    const before = await nodeCount(page);
    const start = Date.now();
    await toggle.press("Enter");
    await expect(field(page, "PasswordField number 199")).toBeVisible();
    expect(Date.now() - start).toBeLessThan(3000);
    await toggle.press("Enter");
    await expect.poll(() => nodeCount(page)).toBe(before);
  });
});
