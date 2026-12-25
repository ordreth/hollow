import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/toolbar";

standStill();
pageChecks(path);

const bar = (page: Page, name: string) => page.getByRole("toolbar", { name, exact: true });
const control = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const field = (page: Page, name: string) => page.getByRole("textbox", { name, exact: true });
const flag = (page: Page, name: string) => page.getByRole("switch", { name, exact: true });
const press = (target: Locator, hasTouch: boolean | undefined) => (hasTouch ? target.tap() : target.click());
const down = (target: Locator) => expect(target).toHaveAttribute("aria-pressed", "true");
const up = (target: Locator) => expect(target).toHaveAttribute("aria-pressed", "false");
// presses a key, and says where focus has to be then
const goes = async (page: Page, key: string, target: Locator) => {
  await page.keyboard.press(key);
  await expect(target, `${key} to ${target}`).toBeFocused();
};

test("toolbar: what it opens is accessible, light and dark", async ({ page }) => {
  await page.goto(path);
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    for (const [name, popup] of [
      ["Insert", "menu"],
      ["Margins", "dialog"],
    ] as const) {
      await control(page, name).press("Enter");
      await expect(page.getByRole(popup)).toBeVisible();
      expect(await serious(new AxeBuilder({ page }).include(`[role="${popup}"]`))).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(page.getByRole(popup)).toHaveCount(0);
      await expect(control(page, name)).toBeFocused();
    }
  }
});

test("toolbar: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const [set, lock, proof] = [control(page, "Set"), control(page, "Lock up"), control(page, "Pull proof")];
  const number = field(page, "Galley number");
  await set.focus();

  await goes(page, "ArrowRight", lock);
  await goes(page, "ArrowRight", number);
  // arriving selects the text: one press to reach its end, the next to leave
  await goes(page, "ArrowRight", number);
  await goes(page, "ArrowRight", proof);
  await goes(page, "ArrowRight", set);
  await goes(page, "ArrowLeft", proof);
  await goes(page, "ArrowLeft", number);
  await goes(page, "ArrowLeft", number);
  await goes(page, "ArrowLeft", lock);

  // the whole bar is one stop, and it is where it was left
  await goes(page, "Tab", control(page, "Gather"));
  await goes(page, "Shift+Tab", lock);

  await goes(page, "Tab", control(page, "Gather"));
  await goes(page, "ArrowDown", control(page, "Stitch"));
  await goes(page, "ArrowDown", control(page, "Gather"));
  await goes(page, "ArrowUp", control(page, "Stitch"));
});

test("toolbar: toggle groups join the bar and dress the line", async ({ page, hasTouch }) => {
  await page.goto(path);
  const line = page.getByText("The tide goes out");
  await press(control(page, "Bold"), hasTouch);
  await down(control(page, "Bold"));
  await expect(line).toHaveCSS("font-weight", "800");

  await control(page, "Underline").focus();
  // from one group into the next, past the line between them
  await goes(page, "ArrowRight", control(page, "Align left"));
  await page.keyboard.press(" ");
  await down(control(page, "Align left"));
  await up(control(page, "Align centre"));
  await expect(line).toHaveCSS("text-align", "left");
  // one side stays chosen
  await page.keyboard.press("Enter");
  await down(control(page, "Align left"));
  await control(page, "Align right").focus();
  await goes(page, "ArrowRight", bar(page, "Text style").getByRole("link", { name: "Style guide" }));
});

test("toolbar: menu, popover and tooltip open from its buttons", async ({ page, hasTouch }) => {
  await page.goto(path);
  const [insert, margins] = [control(page, "Insert"), control(page, "Margins")];
  const [undo, redo] = [control(page, "Undo"), control(page, "Redo")];
  const sheet = bar(page, "Poster tools").locator("+ output");

  await press(insert, hasTouch);
  await press(page.getByRole("menuitem", { name: "Photograph" }), hasTouch);
  await expect(sheet).toHaveText("Headline · Photograph");

  // the menu is the menu trigger's: the down arrow opens it too, and Escape gives the focus back
  await insert.focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("menuitem", { name: "Photograph" })).toBeFocused();
  await goes(page, "Escape", insert);
  await goes(page, "ArrowRight", margins);
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog", { name: "Margins" })).toBeVisible();
  await goes(page, "Escape", margins);

  await goes(page, "ArrowRight", undo);
  await expect(page.locator('[data-part="tooltip-popup"][data-open]')).toHaveText("Undo");
  await page.keyboard.press("Enter");
  await expect(sheet).toHaveText("Headline");
  // disabled, and still reached
  await page.keyboard.press("Enter");
  await expect(sheet).toHaveText("A clean sheet");
  await expect(undo).toHaveAttribute("aria-disabled", "true");
  await expect(undo).toBeFocused();
  await goes(page, "ArrowRight", redo);
  await page.keyboard.press("Enter");
  await expect(sheet).toHaveText("Headline");

  await press(control(page, "Print the poster"), hasTouch);
  await expect(sheet).toHaveText("A clean sheet");
});

test("toolbar: its fields filter and size, and its link is a link", async ({ page, hasTouch }) => {
  await page.goto(path);
  const archive = bar(page, "Archive tools");
  const search = field(page, "Search the archive");
  const size = field(page, "Type size");
  const list = archive.locator("+ ul");

  await search.fill("map");
  await expect(list.getByRole("listitem")).toHaveText(["Map of the shoals"]);
  // the caret is at the end: one more press leaves, past the field's buttons
  await goes(page, "ArrowRight", size);
  await page.keyboard.press("ArrowUp");
  await expect(size).toHaveValue("17");
  await expect(list).toHaveCSS("font-size", "17px");
  await press(control(page, "Larger type"), hasTouch);
  await expect(size).toHaveValue("18");

  // pressing a button of the field leaves the bar its Tab stop
  await archive.getByRole("link", { name: "Finding aid" }).focus();
  await page.keyboard.press("Shift+Tab");
  await expect(archive.locator(":focus")).toHaveCount(0);
  await goes(page, "Tab", archive.getByRole("link", { name: "Finding aid" }));

  await goes(page, "ArrowLeft", control(page, "Keep at hand"));
  await page.keyboard.press(" ");
  await down(control(page, "Keep at hand"));
  await expect(archive.getByRole("link", { name: "Finding aid" })).toHaveAttribute("href", "#/field");
});

test("toolbar: a vertical one stacks and takes the up and down arrows", async ({ page }) => {
  await page.goto(path);
  const tools = bar(page, "Drawing tools");
  await expect(tools).toHaveAttribute("aria-orientation", "vertical");
  const boxes = await Promise.all(["Pencil", "Brush", "Fresh sheet"].map((name) => control(page, name).boundingBox()));
  for (const [index, box] of boxes.slice(1).entries()) expect(box?.y).toBeGreaterThan(boxes[index]?.y ?? 0);

  await control(page, "Pencil").focus();
  await goes(page, "ArrowDown", control(page, "Brush"));
  await page.keyboard.press(" ");
  await goes(page, "ArrowDown", control(page, "Eraser"));
  await goes(page, "ArrowDown", control(page, "Fresh sheet"));
  await page.keyboard.press("Enter");
  await expect(tools.locator("+ output")).toHaveText("Sheet 2, with the brush");
  await goes(page, "ArrowDown", control(page, "Pencil"));
});

test("toolbar: what is out of use stays findable or not, as it says", async ({ page }) => {
  await page.goto(path);
  await control(page, "Thread").focus();
  await goes(page, "ArrowRight", control(page, "Weave"));
  // Dye is passed over
  await goes(page, "ArrowRight", control(page, "Trim"));
  await expect(control(page, "Trim")).toHaveAttribute("aria-disabled", "true");
  await expect(control(page, "Dye")).toBeDisabled();
  for (const name of ["Warp", "Weft"]) await expect(control(page, name)).toHaveAttribute("aria-disabled", "true");
});

test("toolbar: in the playground it stands up, turns round, and layers leave", async ({ page, hasTouch }) => {
  await page.goto(path);
  const tools = bar(page, "Press tools");
  const [cyan, magenta] = [control(page, "Cyan"), control(page, "Magenta")];
  const code = page.getByRole("region", { name: "Code for the playground" });

  await press(control(page, "Print"), hasTouch);
  await expect(page.getByText("Print pressed")).toBeVisible();

  await press(flag(page, "Right to left"), hasTouch);
  await cyan.focus();
  await goes(page, "ArrowLeft", magenta);
  expect((await magenta.boundingBox())?.x).toBeLessThan((await cyan.boundingBox())?.x ?? 0);
  await press(flag(page, "Right to left"), hasTouch);

  await press(page.getByRole("combobox", { name: "Orientation" }), hasTouch);
  await press(page.getByRole("option", { name: "vertical" }), hasTouch);
  await expect(tools).toHaveAttribute("aria-orientation", "vertical");
  await cyan.focus();
  await goes(page, "ArrowDown", magenta);
  await expect(code).toContainText('orientation="vertical"');

  await press(flag(page, "Surface"), hasTouch);
  await expect(code).not.toContainText("toolbar.css");
  await expect(tools).toHaveCSS("border-top-width", "0px");

  await press(flag(page, "Disabled"), hasTouch);
  await expect(control(page, "Print")).toHaveAttribute("aria-disabled", "true");
});

test("toolbar: nothing is wider than a very narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto(path);
  await expect(page.locator("h1")).toBeVisible();
  for (const each of await page.getByRole("toolbar").all()) {
    const box = await each.boundingBox();
    if (!box) continue;
    expect(box.x, await each.getAttribute("aria-label").then(String)).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(320);
  }
});

test.describe("touch", () => {
  test.use({ hasTouch: true });

  test("toolbar: a tap presses, and opens what a button opens", async ({ page }) => {
    await page.goto(path);
    await control(page, "Bold").tap();
    await down(control(page, "Bold"));
    await control(page, "Insert").tap();
    await page.getByRole("menuitem", { name: "Ruled line" }).tap();
    await expect(bar(page, "Poster tools").locator("+ output")).toHaveText("Headline · Ruled line");
    await control(page, "Fresh sheet").tap();
    await expect(bar(page, "Drawing tools").locator("+ output")).toHaveText("Sheet 2, with the pencil");
  });
});
