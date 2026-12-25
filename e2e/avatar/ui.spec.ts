import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/avatar";

standStill();
pageChecks(path);

const image = (page: Page, name: string) => page.getByRole("img", { name, exact: true });
const flag = (page: Page, name: string) => page.getByRole("switch", { name, exact: true });
const examples = (page: Page) => page.locator("#examples");
const pick = async (page: Page, choice: string, option: string) => {
  await page.getByRole("combobox", { name: choice, exact: true }).click();
  await page.getByRole("option", { name: option, exact: true }).click();
};

test("avatar: a picture once it is there, and a stand-in under the same name", async ({ page }) => {
  await page.goto(path);
  await expect(image(page, "Mira Stone")).toHaveAttribute("data-part", "avatar-image");
  await expect(image(page, "Ode Fell")).toHaveAttribute("data-part", "avatar-fallback");
  await expect(image(page, "Ode Fell")).toHaveText("OF");
  await expect(image(page, "Unknown caver").locator("svg")).toBeVisible();
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    expect(await serious(new AxeBuilder({ page }).include("#examples").include("#playground"))).toEqual([]);
  }
});

test("avatar: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const nell = page.getByRole("button", { name: "Nell Basalt", exact: true });
  const tam = page.getByRole("button", { name: "Tam Dolomite", exact: true });
  const output = page.locator(".keyboard output");

  await nell.press("Enter");
  await expect(output).toHaveText("Chosen: Nell Basalt.");
  // the one in between is no control
  await page.keyboard.press("Tab");
  await expect(tam).toBeFocused();
  await expect(tam).toHaveCSS("outline-style", "solid");
  await page.keyboard.press(" ");
  await expect(output).toHaveText("Chosen: Tam Dolomite.");
  await page.keyboard.press("Shift+Tab");
  await expect(nell).toBeFocused();
});

test("avatar: a torn photo leaves the initials, a mended one comes back", async ({ page, hasTouch }) => {
  await page.goto(path);
  const press = (name: string) => {
    const button = page.getByRole("button", { name, exact: true });
    return hasTouch ? button.tap() : button.click();
  };
  const juno = image(page, "Juno Vale");
  const output = examples(page).getByText(/^Photo:/);

  await expect(juno).toHaveAttribute("data-part", "avatar-image");
  await expect(output).toHaveText("Photo: loaded.");
  await press("Tear the photo");
  await expect(output).toHaveText("Photo: error.");
  // the picture leaves over its stand-in, and both answer to the name until it has
  await expect(examples(page).getByAltText("Juno Vale")).toHaveCount(0);
  await expect(juno).toHaveAttribute("data-part", "avatar-fallback");
  await expect(juno).toHaveText("JV");
  await press("Mend the photo");
  await expect(juno).toHaveAttribute("data-part", "avatar-image");
});

test("avatar: one variable sizes it, and one beside a name is quiet", async ({ page }) => {
  await page.goto(path);
  for (const [value, width] of [
    ["1.75rem", "28px"],
    ["2.5rem", "40px"],
    ["6rem", "96px"],
  ] as const) {
    const slate = image(page, `Kit Slate at ${value}`).locator("..");
    await expect(slate).toHaveCSS("width", width);
    await expect(slate).toHaveCSS("height", width);
  }
  await expect(image(page, "4 more cavers")).toHaveText("+4");
  await expect(examples(page).getByText("Rin Sandstone leads the dive")).toMatchAriaSnapshot(
    "- paragraph: Rin Sandstone leads the dive",
  );
});

test("avatar: the playground changes photo, size and layers", async ({ page }) => {
  await page.goto(path);
  const stage = page.locator("#playground .stage");
  const root = stage.locator('[data-part="avatar-root"]');
  const code = page.locator("#playground pre");

  await expect(stage.getByRole("img", { name: "Pip Gypsum" })).toHaveAttribute("data-part", "avatar-image");
  await expect(root).toHaveCSS("width", "128px");

  await pick(page, "Photo", "Torn");
  await expect(stage.getByRole("img", { name: "Pip Gypsum" })).toHaveText("PG");
  await flag(page, "Sign for initials").click();
  await expect(stage.locator("svg.lucide-bone")).toBeVisible();
  await expect(code).toContainText("<Bone");

  await pick(page, "Photo", "None");
  await pick(page, "Delay in ms", "600");
  await expect(code).toContainText("delay={600}");
  await expect(stage.getByRole("img", { name: "Pip Gypsum" })).toBeVisible();

  await flag(page, "Square").click();
  await expect(root).toHaveCSS("border-top-left-radius", "22%");
  await flag(page, "Surface").click();
  await expect(root).toHaveCSS("border-top-width", "0px");
});

test("avatar: the anatomy follows its specimen", async ({ page }) => {
  await page.goto(path);
  const layers = page.locator("#anatomy .exploder-stage");
  await expect(layers).toContainText("status: loaded");
  await page.getByRole("button", { name: "Specimen photo", exact: true }).click();
  await expect(layers).toContainText("status: error");
});
