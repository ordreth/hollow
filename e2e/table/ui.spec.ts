import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/table";

standStill();
pageChecks(path);

const table = (page: Page, name: string) => page.getByRole("table", { name, exact: true });
const region = (page: Page, name: string) => page.getByRole("region", { name, exact: true });
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const box = (page: Page, name: string) => page.getByRole("checkbox", { name, exact: true });
const heading = (root: Locator, name: string) => root.getByRole("columnheader", { name, exact: true });
/** The row headers of the body: which rows are there, and in what order. */
const names = (root: Locator) => root.locator('tbody [data-part="table-row-header"]');
const at = (scroller: Locator) => scroller.evaluate((el) => ({ left: el.scrollLeft, top: el.scrollTop }));
const boxOf = async (locator: Locator) => {
  const found = await locator.boundingBox();
  if (!found) throw new Error("nothing to measure");
  return found;
};

test("table: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const practice = region(page, "Keyboard practice");
  const knot = button(page, "Knot");
  const end = await practice.evaluate((el) => el.scrollHeight - el.clientHeight);
  expect(end).toBeGreaterThan(0);

  // the scroll is animated, and a key pressed before it comes to rest can be lost
  const rest = () =>
    practice.evaluate(
      (el) =>
        new Promise<void>((done) => {
          let last = "";
          let same = 0;
          const look = () => {
            const now = `${el.scrollLeft} ${el.scrollTop}`;
            same = now === last ? same + 1 : 0;
            last = now;
            if (same < 15) requestAnimationFrame(look);
            else done();
          };
          look();
        }),
    );
  const press = async (key: string, side: "left" | "top") => {
    await rest();
    await page.keyboard.press(key);
    return expect.poll(async () => (await at(practice))[side]);
  };

  await practice.focus();
  await (await press("ArrowRight", "left")).toBeGreaterThan(0);
  await (await press("ArrowLeft", "left")).toBe(0);
  await (await press("ArrowDown", "top")).toBeGreaterThan(0);
  await (await press("ArrowUp", "top")).toBe(0);
  await (await press("PageDown", "top")).toBeGreaterThan(0);
  await (await press("PageUp", "top")).toBe(0);
  await (await press("End", "top")).toBe(end);
  await (await press("Home", "top")).toBe(0);

  await page.keyboard.press("Tab");
  await expect(knot).toBeFocused();
  const knots = table(page, "Knots");
  await page.keyboard.press("Enter");
  await expect(heading(knots, "Knot")).toHaveAttribute("aria-sort", "descending");
  await expect(names(knots).first()).toHaveText("Prusik");
  await page.keyboard.press("Space");
  await expect(heading(knots, "Knot")).toHaveAttribute("aria-sort", "ascending");
  await expect(names(knots).first()).toHaveText("Alpine butterfly");
  await page.keyboard.press("Shift+Tab");
  await expect(practice).toBeFocused();
});

test("table: a press on a heading sorts by hand, and only that heading says so", async ({ page }) => {
  await page.goto(path);
  const camps = table(page, "Camps");
  await expect(names(camps)).toHaveText(["Base camp", "Balcony bivouac", "Gallery camp", "Sump camp"]);
  await expect(heading(camps, "Below (m)")).toHaveAttribute("aria-sort", "ascending");
  await button(page, "Below (m)").click();
  await expect(heading(camps, "Below (m)")).toHaveAttribute("aria-sort", "descending");
  await expect(names(camps)).toHaveText(["Sump camp", "Gallery camp", "Balcony bivouac", "Base camp"]);
  await button(page, "Beds").click();
  await expect(names(camps)).toHaveText(["Balcony bivouac", "Sump camp", "Gallery camp", "Base camp"]);
  await expect(camps.locator("[aria-sort]")).toHaveText(["Beds"]);
});

test("table: TanStack orders the rows one way, the other, and as they came", async ({ page }) => {
  await page.goto(path);
  const caves = table(page, "Caves surveyed");
  const came = ["Echo Shaft", "Old Cistern", "Blind River", "The Bellows"];
  const deep = heading(caves, "Deep (m)");
  const sign = deep.locator("svg");
  await expect(names(caves)).toHaveText(came);

  // numbers start from the largest
  await button(page, "Deep (m)").click();
  await expect(deep).toHaveAttribute("aria-sort", "descending");
  await expect(names(caves)).toHaveText(["The Bellows", "Echo Shaft", "Blind River", "Old Cistern"]);
  await expect(sign).toHaveCSS("rotate", "180deg");
  await button(page, "Deep (m)").click();
  await expect(deep).toHaveAttribute("aria-sort", "ascending");
  await expect(names(caves)).toHaveText(["Old Cistern", "Blind River", "Echo Shaft", "The Bellows"]);
  await expect(sign).toHaveCSS("rotate", "none");
  await button(page, "Deep (m)").click();
  await expect(caves.locator("[aria-sort]")).toHaveCount(0);
  await expect(names(caves)).toHaveText(came);

  await button(page, "Cave").click();
  await expect(heading(caves, "Cave")).toHaveAttribute("aria-sort", "ascending");
  await expect(names(caves)).toHaveText(["Blind River", "Echo Shaft", "Old Cistern", "The Bellows"]);
});

test("table: a search leaves what matches, and says when nothing does", async ({ page }) => {
  await page.goto(path);
  const finds = table(page, "Finds");
  const search = page.getByRole("searchbox", { name: "Search the finds" });
  await search.fill("dry");
  await expect(names(finds)).toHaveText(["Bone needle", "Wooden ladder rung"]);
  await expect(page.getByText("2 of 5 finds")).toBeVisible();
  await search.fill("zeppelin");
  await expect(names(finds)).toHaveCount(0);
  await expect(finds.getByRole("cell", { name: "Nothing found by that name." })).toHaveAttribute("colspan", "2");
  await expect(page.getByText("0 of 5 finds")).toBeVisible();
  await search.fill("");
  await expect(names(finds)).toHaveCount(5);
});

test("table: rows are chosen one by one or all together", async ({ page }) => {
  await page.goto(path);
  const team = table(page, "Who goes down");
  const everyone = box(page, "Take everyone");
  const chosen = team.locator('[data-part="table-row"][data-selected]');
  await box(page, "Take Noor").click();
  await expect(chosen).toHaveCount(1);
  await expect(page.getByText("1 of 4 going down")).toBeVisible();
  await expect(everyone).toHaveAttribute("aria-checked", "mixed");
  await everyone.click();
  await expect(everyone).toHaveAttribute("aria-checked", "true");
  await expect(chosen).toHaveCount(4);
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    expect(await serious(new AxeBuilder({ page }).include("#examples"))).toEqual([]);
  }
  await everyone.press("Space");
  await expect(chosen).toHaveCount(0);
  await expect(page.getByText("0 of 4 going down")).toBeVisible();
});

test("table: the pages turn, and stop at both ends", async ({ page }) => {
  await page.goto(path);
  const log = table(page, "Expedition log");
  const earlier = button(page, "Earlier");
  const later = button(page, "Later");
  await expect(names(log)).toHaveText(["1", "2", "3", "4"]);
  await expect(earlier).toHaveAttribute("aria-disabled", "true");
  await later.click();
  await expect(names(log)).toHaveText(["5", "6", "7", "8"]);
  await later.press("Enter");
  await expect(names(log)).toHaveText(["9"]);
  await expect(page.getByText("Page 3 of 3")).toBeVisible();
  await expect(later).toHaveAttribute("aria-disabled", "true");
  await expect(later).toBeFocused();
  await earlier.click();
  await expect(page.getByText("Page 2 of 3")).toBeVisible();
});

test("table: a wide one scrolls in its region, under a head that stays", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(path);
  const levels = region(page, "Water today, cm");
  await levels.scrollIntoViewIfNeeded();
  const gauge = heading(levels, "Gauge");
  await levels.evaluate((el) => el.scrollTo({ left: el.scrollWidth, top: el.scrollHeight }));
  await expect.poll(async () => (await at(levels)).left).toBeGreaterThan(0);
  const [frame, head] = [await boxOf(levels), await boxOf(gauge)];
  expect(head.y - frame.y).toBeLessThan(2);
  await expect(levels.getByRole("rowheader", { name: "Resurgence" })).toBeAttached();
});

test("table: the states", async ({ page }) => {
  await page.goto(path);
  const nothing = table(page, "Nothing yet");
  await expect(nothing.getByRole("cell", { name: "No samples so far." })).toBeVisible();
  await expect(button(page, "Sample")).toBeDisabled();

  const mirrored = table(page, "الكهوف");
  const name = await boxOf(heading(mirrored, "الكهف"));
  const depth = await boxOf(heading(mirrored, "العمق"));
  expect(name.x).toBeGreaterThan(depth.x);
  await expect(mirrored.locator('[data-part="table-row"][data-selected]')).toHaveText(/412/);
});

test("table: the playground sorts, chooses, empties and turns around", async ({ page }) => {
  await page.goto(path);
  const shafts = table(page, "Shafts");
  const code = region(page, "Code for the playground");
  const toggle = (name: string) => page.getByRole("switch", { name, exact: true });
  const metres = heading(shafts, "Metres down");
  await expect(metres).toHaveAttribute("aria-sort", "descending");
  await expect(names(shafts).first()).toHaveText("Bellows");
  await button(page, "Metres down").click();
  await expect(shafts.locator("[aria-sort]")).toHaveCount(0);
  await expect(names(shafts).first()).toHaveText("Echo");
  await button(page, "Shaft").click();
  await expect(names(shafts).first()).toHaveText("Bellows");

  await box(page, "Take shaft Echo").click();
  await expect(shafts.locator("[data-selected]")).toHaveCount(2);
  await expect(page.locator(".table-shafts span[data-on]")).toHaveCount(2);
  for (const colorScheme of schemes) {
    await page.emulateMedia({ colorScheme });
    expect(await serious(new AxeBuilder({ page }).include("#playground"))).toEqual([]);
  }

  await toggle("Selection").uncheck();
  await expect(shafts.getByRole("checkbox")).toHaveCount(0);
  await toggle("Sorting").uncheck();
  await expect(shafts.getByRole("button")).toHaveCount(0);
  await toggle("No rows").check();
  await expect(shafts.getByRole("cell", { name: "No shafts yet." })).toHaveAttribute("colspan", "2");
  await expect(code).toContainText("<Table.Empty colSpan={2}>");
  await toggle("Caption").uncheck();
  await expect(shafts.locator("caption")).toHaveCount(0);
  await expect(region(page, "Shafts")).toBeVisible();
  await toggle("Short, head stays").check();
  await expect(code).toContainText("maxHeight: 180");
  await toggle("Right to left").check();
  await expect(code).toContainText('<div dir="rtl">');
  await toggle("Surface").uncheck();
  await expect(shafts).toHaveAttribute("data-bare");
  await expect(code).not.toContainText("table.css");
});

test("table: the anatomy's specimen drives its layers", async ({ page }) => {
  await page.goto(path);
  const specimen = table(page, "Specimen finds");
  await button(page, "Age in years").click();
  await expect(heading(specimen, "Age in years")).toHaveAttribute("aria-sort", "descending");
  await expect(names(specimen)).toHaveText(["Needle", "Bead", "Lamp"]);
  await expect(page.locator(".exploder-world th[aria-sort]")).toHaveAttribute("aria-sort", "descending");
  await expect(page.locator(".exploder-world .aria").first()).toContainText("Needle, Bead, Lamp");
});

test.describe("touch", () => {
  test.use({ hasTouch: true });

  test("table: a tap sorts and chooses", async ({ page }) => {
    await page.goto(path);
    const camps = table(page, "Camps");
    await button(page, "Beds").tap();
    await expect(heading(camps, "Beds")).toHaveAttribute("aria-sort", "ascending");
    await box(page, "Take Teo").tap();
    await expect(table(page, "Who goes down").locator("[data-selected]")).toHaveCount(1);
  });
});
