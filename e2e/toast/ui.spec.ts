import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/toast";

standStill();
pageChecks(path);

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const stack = (page: Page, name: string) => page.getByRole("region", { name, exact: true });
const toasts = (region: Locator) => region.locator('[data-part="toast-root"]:not([data-ending-style])');
// by its attribute: Base UI hides it from screen readers, and from a lookup by name, until the stack is open
const dismiss = (toast: Locator) => toast.locator('[data-part="toast-close"]');
const press = (target: Locator, hasTouch: boolean | undefined) => (hasTouch ? target.tap() : target.click());

/** Drags from the words of a toast, where there is nothing to press. */
async function swipe(page: Page, toast: Locator, dx: number, dy: number): Promise<void> {
  await toast.scrollIntoViewIfNeeded();
  const box = await toast.locator('[data-part="toast-title"]').boundingBox();
  if (!box) throw new Error("no toast to swipe");
  const x = box.x + 8;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + dx / 2, y + dy / 2, { steps: 4 });
  await page.mouse.move(x + dx, y + dy, { steps: 4 });
  await page.mouse.up();
}

// every button on the page of Toast that brings one, and the stack it lands in
const all: [trigger: string, stack: string][] = [
  ["Send a toast", "Playground news"],
  ["Drop a specimen", "Specimens"],
  ["Save the draft", "Draft news"],
  ["Delete the letter", "Letter news"],
  ["Upload the report", "Upload news"],
  ["Pay the bill", "Payment news"],
  ["Copy the link", "Link news"],
  ["Send some news", "Team news"],
  ["Try the keys", "Keyboard notes"],
];

for (const [trigger, name] of all) {
  test(`toast, ${trigger}: arrives by keyboard, and is accessible closed and open`, async ({ page }) => {
    await page.goto(path);
    const region = stack(page, name);
    await button(page, trigger).press("Enter");
    await expect(toasts(region).first()).toBeVisible();
    // Base UI keeps an urgent toast from screen readers until the focus is in the stack, because a second copy
    // says it as an alert, and in the stack it has focus guards: hidden boxes that take the focus to move it on.
    // axe reports only that something hidden can be focused
    const hidden = trigger === "Pay the bill" ? ["aria-hidden-focus"] : [];
    for (const colorScheme of schemes) {
      await page.emulateMedia({ colorScheme });
      expect(await serious(new AxeBuilder({ page }).include(`[aria-label="${name}"]`), hidden)).toEqual([]);
    }
    // F6 opens the stack
    await page.keyboard.press("F6");
    await expect(region).toBeFocused();
    await expect(toasts(region).first()).toHaveAttribute("data-expanded", "");
    for (const colorScheme of schemes) {
      await page.emulateMedia({ colorScheme });
      expect(await serious(new AxeBuilder({ page }).include(`[aria-label="${name}"]`), hidden)).toEqual([]);
    }
  });
}

test("toast: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const trigger = button(page, "Try the keys");
  const region = stack(page, "Keyboard notes");
  const newer = page.getByRole("dialog", { name: "The newer note", exact: true });
  const older = page.getByRole("dialog", { name: "The older note", exact: true });

  await trigger.press("Enter");
  await expect(toasts(region)).toHaveCount(2);
  await expect(trigger).toBeFocused();

  // F6 there and back
  await page.keyboard.press("F6");
  await expect(region).toBeFocused();
  await page.keyboard.press("F6");
  await expect(trigger).toBeFocused();

  // Tab goes through them, the newest first; Shift+Tab goes back
  await page.keyboard.press("F6");
  for (const stop of [
    newer,
    button(page, "Open the newer"),
    button(page, "Dismiss the newer"),
    older,
    button(page, "Open the older"),
    button(page, "Dismiss the older"),
  ]) {
    await page.keyboard.press("Tab");
    await expect(stop).toBeFocused();
  }
  await page.keyboard.press("Shift+Tab");
  await expect(button(page, "Open the older")).toBeFocused();

  // Enter and Space press the button
  await page.keyboard.press("Enter");
  await expect(toasts(region)).toHaveCount(1);
  await expect(newer).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Space");
  await expect(toasts(region)).toHaveCount(0);
  await expect(trigger).toBeFocused();

  // Escape dismisses the one with the focus, and only it
  await trigger.press("Enter");
  await expect(toasts(region)).toHaveCount(2);
  await page.keyboard.press("F6");
  await page.keyboard.press("Tab");
  await expect(newer).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toasts(region)).toHaveCount(1);
  await expect(older).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toasts(region)).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test("toast: a pointer or a finger opens the stack and dismisses", async ({ page, hasTouch }) => {
  await page.goto(path);
  const region = stack(page, "Draft news");
  await press(button(page, "Save the draft"), hasTouch);
  await expect(toasts(region)).toHaveCount(1);
  await press(toasts(region), hasTouch);
  await expect(toasts(region)).toHaveAttribute("data-expanded", "");
  await press(dismiss(toasts(region)), hasTouch);
  await expect(toasts(region)).toHaveCount(0);
});

test("toast: leaves by itself, but not while pointed at", async ({ page, hasTouch }) => {
  await page.clock.install();
  await page.goto(path);
  const region = stack(page, "Draft news");
  await button(page, "Save the draft").press("Enter");
  await expect(toasts(region)).toHaveCount(1);
  if (!hasTouch) {
    await toasts(region).hover();
    await page.clock.runFor(8000);
    await expect(toasts(region)).toHaveCount(1);
    await page.mouse.move(4, 4);
  }
  await page.clock.runFor(8000);
  await expect(toasts(region)).toHaveCount(0);
});

test("toast: a swipe down or aside dismisses, a short one does not", async ({ page }) => {
  await page.goto(path);
  const region = stack(page, "Draft news");
  for (const [dx, dy] of [
    [120, 0],
    [0, 80],
  ] as const) {
    await button(page, "Save the draft").press("Enter");
    await swipe(page, toasts(region), dx / 8, dy / 8);
    await expect(toasts(region)).toHaveCount(1);
    await swipe(page, toasts(region), dx, dy);
    await expect(toasts(region)).toHaveCount(0);
  }
  // and one that names its own directions goes up
  const link = stack(page, "Link news");
  await button(page, "Copy the link").press("Enter");
  await swipe(page, toasts(link), 0, -80);
  await expect(toasts(link)).toHaveCount(0);
});

test("toast: the action takes it back, and the same id is one toast", async ({ page, hasTouch }) => {
  await page.goto(path);
  const region = stack(page, "Letter news");
  await press(button(page, "Delete the letter"), hasTouch);
  await press(button(page, "Deleted. Again?"), hasTouch);
  await expect(toasts(region)).toHaveCount(1);
  await press(button(page, "Undo"), hasTouch);
  await expect(toasts(region)).toHaveCount(0);
  await expect(button(page, "Delete the letter")).toBeVisible();
});

test("toast: one toast follows a promise to success or failure", async ({ page }) => {
  await page.goto(path);
  const region = stack(page, "Upload news");
  await button(page, "Upload the report").press("Enter");
  await expect(toasts(region)).toHaveAttribute("data-type", "loading");
  await expect(toasts(region)).toHaveAttribute("data-type", "success");
  await expect(toasts(region)).toContainText("report.pdf is in the shared folder.");
  await dismiss(toasts(region)).click();
  await button(page, "Upload and fail").press("Enter");
  await expect(toasts(region)).toHaveAttribute("data-type", "error");
  await expect(toasts(region)).toContainText("The line dropped.");
});

test("toast: an urgent one is an alert and stays", async ({ page }) => {
  await page.clock.install();
  await page.goto(path);
  const region = stack(page, "Payment news");
  await button(page, "Pay the bill").press("Enter");
  await expect(page.getByRole("alert")).toContainText("Payment refused");
  await expect(toasts(region)).toHaveAttribute("role", "alertdialog");
  await page.clock.runFor(60_000);
  await expect(toasts(region)).toHaveCount(1);
});

test("toast: three show, the rest wait, and the stack fans out", async ({ page, hasTouch }) => {
  await page.goto(path);
  const region = stack(page, "Team news");
  for (let sent = 0; sent < 4; sent += 1) await button(page, "Send some news").press("Enter");
  await expect(toasts(region)).toHaveCount(4);
  await expect(region.locator('[data-part="toast-root"][data-limited]')).toHaveCount(1);
  const front = toasts(region).first();
  const behind = toasts(region).nth(1);
  await expect(behind.locator('[data-part="toast-content"]')).toHaveCSS("opacity", "0");
  await press(front, hasTouch);
  await expect(behind.locator('[data-part="toast-content"]')).toHaveCSS("opacity", "1");
  // apart, not on top of each other
  await expect
    .poll(async () => {
      const [low, high] = [await front.boundingBox(), await behind.boundingBox()];
      return low && high ? low.y - (high.y + high.height) : -1;
    })
    .toBeGreaterThan(0);
  await front.getByRole("button", { name: "Got it" }).click();
  await expect(toasts(region)).toHaveCount(3);
  await expect(region.locator('[data-part="toast-root"][data-limited]')).toHaveCount(0);
  await button(page, "Clear the news").press("Enter");
  await expect(toasts(region)).toHaveCount(0);
});

test("toast: the playground moves the corner, and the tape tells", async ({ page }) => {
  await page.goto(path);
  const region = stack(page, "Playground news");
  const tape = page.getByRole("list", { name: "What happened" });
  await page.getByRole("combobox", { name: "Place" }).click();
  await page.getByRole("option", { name: "top", exact: true }).click();
  await button(page, "Send a toast").press("Enter");
  await expect(region).toHaveClass(/at-top/);
  await expect(toasts(region)).toHaveCSS("top", "0px");
  await page.getByRole("switch", { name: "With an action" }).check();
  await button(page, "Send a toast").press("Enter");
  await button(page, "Answer").press("Enter");
  await expect(tape).toContainText("answered: 2");
  await button(page, "Sweep them away").press("Enter");
  await expect(toasts(region)).toHaveCount(0);
  await expect(tape).toContainText("closed: 1");
});

test("toast: the anatomy follows the specimen", async ({ page }) => {
  await page.goto(path);
  const region = stack(page, "Specimens");
  await button(page, "Drop a specimen").press("Enter");
  await page.getByRole("textbox", { name: "Specimen words" }).fill("Renamed echo");
  await expect(toasts(region).locator('[data-part="toast-title"]')).toHaveText("Renamed echo");
});
