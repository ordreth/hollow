import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { combobox, listbox, option, pageChecks, schemes, serious, standStill } from "../shared";

const path = "/__ui.html#/drawer";

standStill();
pageChecks(path);

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const drawer = (page: Page, name: string) => page.getByRole("dialog", { name, exact: true });
const popups = '[data-part="drawer-popup"][data-open]';
/** A press on the page beside whatever is open. */
const outside = (page: Page, hasTouch: boolean | undefined) =>
  hasTouch ? page.touchscreen.tap(8, 8) : page.mouse.click(8, 8);
const press = (target: Locator, hasTouch: boolean | undefined) => (hasTouch ? target.tap() : target.click());

const box = async (target: Locator) => {
  const found = await target.boundingBox();
  if (!found) throw new Error("nothing to measure");
  return found;
};

type Point = { x: number; y: number };

/** A drag with the mouse. */
async function drag(page: Page, from: Point, by: Point): Promise<void> {
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(from.x + by.x, from.y + by.y, { steps: 10 });
  // held for a moment, so that the distance decides and not the speed
  await page.waitForTimeout(100);
  await page.mouse.up();
}

/** A drag with a finger, which only Chromium can be told to do. */
async function swipe(page: Page, from: Point, by: Point): Promise<void> {
  const session = await page.context().newCDPSession(page);
  const touch = (type: "touchStart" | "touchMove" | "touchEnd", done: number) =>
    session.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: type === "touchEnd" ? [] : [{ x: from.x + by.x * done, y: from.y + by.y * done }],
    });
  await touch("touchStart", 0);
  for (let step = 1; step <= 10; step += 1) {
    await touch("touchMove", step / 10);
    await page.waitForTimeout(16);
  }
  await page.waitForTimeout(100);
  await touch("touchEnd", 1);
}

// every trigger on the page of Drawer, and the name of what it opens
const all: [trigger: string, name: string][] = [
  ["Open the specimen", "Your pack"],
  ["Open the drawer", "A hollow drawer"],
  ["Check out", "Two lanterns, one rope"],
  ["From below", "From below"],
  ["From above", "From above"],
  ["From the left", "From the left"],
  ["From the right", "From the right"],
  ["Nearby stations", "Nearby stations"],
  ["New order", "New order"],
  ["Open the shelf", "Shelf"],
  ["Your trip", "Your trip"],
  ["Open the inbox", "Inbox"],
  ["Show the notes", "Field notes"],
  ["About the Fern", "Fern"],
  ["No title shown", "Keyboard shortcut"],
  ["Nothing to press", "Saved"],
  ["Keeps what you type", "Draft"],
  ["Your own button", "Rendered by you"],
  ["Try the keys", "Leave a note"],
];

// With axe the popup is found by its attributes, and the names are checked in a test of their own: in Playwright's
// Firefox, a lookup by role and name in a page that axe also walks crashes it.
for (const [trigger] of all) {
  test(`drawer, ${trigger}: opens by keyboard, is accessible open, and gives focus back`, async ({ page }) => {
    await page.goto(path);
    const opener = page.locator(`button:text-is("${trigger}")`);
    for (const colorScheme of schemes) {
      await page.emulateMedia({ colorScheme });
      await opener.press("Enter");
      // the focus is moved in before anything is pressed
      await expect(page.locator(`${popups}:focus-within`)).toBeVisible();
      expect(await serious(new AxeBuilder({ page }).include(popups))).toEqual([]);
      await page.keyboard.press("Escape");
      await expect(page.locator(popups)).toHaveCount(0);
      await expect(opener).toBeFocused();
    }
  });
}

test("drawer: every one has its name", async ({ page }) => {
  await page.goto(path);
  for (const [trigger, name] of all) {
    await button(page, trigger).press("Enter");
    await expect(drawer(page, name)).toBeVisible();
    await expect(page.locator(`${popups}:focus-within`)).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(drawer(page, name)).toBeHidden();
  }
});

test("drawer: the whole page is accessible behind an open one", async ({ page }) => {
  test.slow(true, "axe walks a whole page");
  await page.goto(path);
  await button(page, "Check out").press("Enter");
  await expect(page.locator(`${popups}:focus-within`)).toBeVisible();
  // what is behind is dimmed on purpose and cannot be used; its contrast is checked above, with nothing open
  expect(await serious(new AxeBuilder({ page }).disableRules(["color-contrast"]))).toEqual([]);
});

test("drawer: the keys do what the gallery says", async ({ page }) => {
  await page.goto(path);
  const trigger = button(page, "Try the keys");
  const note = drawer(page, "Leave a note");
  const popup = page.locator(popups);
  const stops = [
    page.getByRole("textbox", { name: "Who it is for" }),
    button(page, "Cancel"),
    button(page, "Leave it"),
    button(page, "Close the note"),
  ];

  await trigger.press("Enter");
  // the drawer itself takes the focus, and the first Tab goes into it
  await expect(popup).toBeFocused();
  // round and round, both ways
  for (const stop of [...stops, stops[0] as Locator]) {
    await page.keyboard.press("Tab");
    await expect(stop).toBeFocused();
  }
  await page.keyboard.press("Shift+Tab");
  await expect(stops[3] as Locator).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(note).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.press(" ");
  await expect(popup).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press(" ");
  await expect(note).toBeHidden();
  await expect(trigger).toBeFocused();
  await page.keyboard.press("Enter");
  // a key pressed before the focus has moved in goes to the trigger
  await expect(popup).toBeFocused();
  for (let index = 0; index < 3; index += 1) await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(note).toBeHidden();
});

test("drawer: a pointer opens it, and a button or a press beside it closes it", async ({ page, hasTouch }) => {
  await page.goto(path);
  const trigger = button(page, "Check out");
  const basket = drawer(page, "Two lanterns, one rope");

  await press(trigger, hasTouch);
  await expect(basket).toBeVisible();
  await expect(page.locator(popups)).toBeFocused();
  await outside(page, hasTouch);
  await expect(basket).toBeHidden();

  await press(trigger, hasTouch);
  await press(button(page, "Close the basket"), hasTouch);
  await expect(basket).toBeHidden();

  await press(trigger, hasTouch);
  await press(button(page, "Pay 34"), hasTouch);
  await expect(button(page, "Paid. Again?")).toBeVisible();
});

test("drawer: each edge holds its own", async ({ page }) => {
  await page.goto(path);
  const size = page.viewportSize() ?? { width: 0, height: 0 };
  const edges = async (name: string) => {
    await button(page, name).press("Enter");
    const found = await box(drawer(page, name));
    await page.keyboard.press("Escape");
    await expect(drawer(page, name)).toBeHidden();
    return {
      left: Math.round(found.x),
      top: Math.round(found.y),
      right: Math.round(found.x + found.width),
      bottom: Math.round(found.y + found.height),
    };
  };
  expect(await edges("From below")).toMatchObject({ left: 0, right: size.width, bottom: size.height });
  expect(await edges("From above")).toMatchObject({ left: 0, right: size.width, top: 0 });
  expect(await edges("From the left")).toMatchObject({ left: 0, top: 0, bottom: size.height });
  expect(await edges("From the right")).toMatchObject({ right: size.width, top: 0, bottom: size.height });
});

// where to take hold of each, and which way takes it away, in parts of its size
const throws: [name: string, at: Point, to: Point][] = [
  ["From below", { x: 0.5, y: 0.1 }, { x: 0, y: 0.8 }],
  ["From above", { x: 0.5, y: 0.9 }, { x: 0, y: -0.8 }],
  ["From the left", { x: 0.8, y: 0.5 }, { x: -0.7, y: 0 }],
  ["From the right", { x: 0.2, y: 0.5 }, { x: 0.7, y: 0 }],
];

const thrown = async (page: Page, move: typeof drag) => {
  for (const [name, at, to] of throws) {
    await test.step(name, async () => {
      await button(page, name).press("Enter");
      await expect(page.locator(`${popups}:focus-within`)).toBeVisible();
      const found = await box(drawer(page, name));
      const from = { x: found.x + found.width * at.x, y: found.y + found.height * at.y };
      const by = { x: found.width * to.x, y: found.height * to.y };
      // not far enough: it comes back
      await move(page, from, { x: by.x / 8, y: by.y / 8 });
      await expect.poll(() => box(drawer(page, name))).toEqual(found);
      await move(page, from, by);
      await expect(drawer(page, name)).toBeHidden();
    });
  }
};

test("drawer: each is swiped away with a pointer, and a short swipe is not enough", async ({ page }) => {
  await page.goto(path);
  await thrown(page, drag);
});

test.describe("by touch", () => {
  test.use({ hasTouch: true });
  test.skip(({ browserName }) => browserName !== "chromium", "only Chromium takes touch events from a test");

  test("drawer: each is swiped away with a finger", async ({ page }) => {
    await page.goto(path);
    await thrown(page, swipe);
  });

  test("drawer: a finger on a long Body scrolls it, and at its top pulls the drawer away", async ({ page }) => {
    await page.goto(path);
    await page.getByRole("switch", { name: "Long content" }).check();
    await button(page, "Open the drawer").tap();
    const sheet = drawer(page, "A hollow drawer");
    const body = page.getByRole("region", { name: "What is in the drawer" });
    await expect(body).toBeVisible();
    const found = await box(body);
    const middle = { x: found.x + found.width / 2, y: found.y + found.height / 2 };
    const scrolled = () => body.evaluate((el) => el.scrollTop);

    await swipe(page, middle, { x: 0, y: -found.height / 3 });
    await expect.poll(scrolled).toBeGreaterThan(0);
    // down again: it scrolls back, and the drawer stays
    await swipe(page, middle, { x: 0, y: found.height / 2 });
    await expect.poll(scrolled).toBe(0);
    await expect(sheet).toBeVisible();
    await swipe(page, { x: middle.x, y: found.y + 10 }, { x: 0, y: found.height * 0.9 });
    await expect(sheet).toBeHidden();
  });

  test("drawer: a finger on the strip opens it", async ({ page }) => {
    await page.goto(path);
    const strip = page.locator('[data-part="drawer-swipe-area"]');
    await strip.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    const found = await box(strip);
    await swipe(page, { x: found.x + 8, y: found.y + 30 }, { x: 180, y: 0 });
    await expect(drawer(page, "Shelf")).toBeVisible();
  });
});

test("drawer: swiped away with motion on, it leaves once the slide is over", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(path);
  // one is in the page from the start: the one that is kept mounted
  const portals = page.locator('[data-part="drawer-portal"]');
  await expect(portals).toHaveCount(1);
  await button(page, "Check out").press("Enter");
  const popup = page.locator(popups);
  const size = page.viewportSize() ?? { width: 0, height: 0 };
  // at rest before it is taken hold of
  await expect
    .poll(async () => {
      const found = await box(popup);
      return Math.round(found.y + found.height);
    })
    .toBe(size.height);
  const found = await box(popup);
  await drag(page, { x: found.x + found.width / 2, y: found.y + 20 }, { x: 0, y: found.height * 0.8 });
  await expect(portals).toHaveCount(1);
});

test("drawer: it rests at its snap points, by a button or a drag", async ({ page }) => {
  await page.goto(path);
  const size = page.viewportSize() ?? { width: 0, height: 0 };
  const sheet = drawer(page, "Nearby stations");
  const shown = async () => Math.round((size.height - (await box(sheet)).y) / 10) * 10;
  const low = Math.round((size.height * 0.45) / 10) * 10;
  const high = Math.round((size.height - 48) / 10) * 10;
  const grab = async (dy: number) => {
    const found = await box(sheet);
    await drag(page, { x: found.x + 20, y: found.y + 20 }, { x: 0, y: dy });
  };

  await button(page, "Nearby stations").press("Enter");
  await expect.poll(shown).toBe(low);
  await button(page, "Show more").press("Enter");
  await expect.poll(shown).toBe(high);
  await expect(sheet).toHaveAttribute("data-expanded", "");
  // what comes after the Body is on the screen at every height
  await expect(button(page, "Done")).toBeInViewport();
  await button(page, "Show less").press("Enter");
  await expect.poll(shown).toBe(low);

  await grab(-(size.height * 0.45));
  await expect.poll(shown).toBe(high);
  await grab(size.height * 0.45);
  await expect.poll(shown).toBe(low);
  await grab(size.height * 0.45);
  await expect(sheet).toBeHidden();
});

test("drawer: the strip opens it by a swipe, inside its box", async ({ page }) => {
  await page.goto(path);
  const shelf = drawer(page, "Shelf");
  const strip = page.locator('[data-part="drawer-swipe-area"]');
  await strip.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  const found = await box(strip);
  await drag(page, { x: found.x + 8, y: found.y + 30 }, { x: 180, y: 0 });
  await expect(shelf).toBeVisible();
  const open = await box(shelf);
  expect(Math.round(open.x)).toBe(Math.round(found.x));
  expect(Math.round(open.height)).toBe(Math.round(found.height));
  await drag(page, { x: open.x + open.width - 20, y: open.y + open.height - 20 }, { x: -open.width * 0.8, y: 0 });
  await expect(shelf).toBeHidden();
});

test("drawer: a Select opened in one is closed first, and alone", async ({ page, hasTouch }) => {
  await page.goto(path);
  const order = drawer(page, "New order");
  await press(button(page, "New order"), hasTouch);

  await press(combobox(page, "Size"), hasTouch);
  await expect(listbox(page)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(listbox(page)).toBeHidden();
  await expect(order).toBeVisible();

  await press(combobox(page, "Size"), hasTouch);
  await press(option(page, "Large"), hasTouch);
  await expect(combobox(page, "Size")).toHaveText("Large");
  await expect(order).toBeVisible();

  await press(button(page, "Place order"), hasTouch);
  await expect(page.getByRole("alert")).toHaveText("Say who it is for.");
  await page.getByRole("textbox", { name: "Name on the cup" }).fill("Ren");
  await page.keyboard.press("Enter");
  await expect(order).toBeHidden();
  await expect(page.getByText("Ordered: Large for Ren")).toBeVisible();
  await expect(button(page, "New order")).toBeFocused();
});

test("drawer: a second one over the first takes Escape and presses alone", async ({ page, hasTouch }) => {
  await page.goto(path);
  const trip = drawer(page, "Your trip");
  const seats = drawer(page, "Seats");
  const under = page.locator('[data-part="drawer-popup"][data-nested-drawer-open]');

  await press(button(page, "Your trip"), hasTouch);
  await press(button(page, "Choose a seat"), hasTouch);
  await expect(seats).toBeVisible();
  await expect(under).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(seats).toBeHidden();
  await expect(under).toHaveCount(0);
  await expect(button(page, "Choose a seat")).toBeFocused();

  await press(button(page, "Choose a seat"), hasTouch);
  await outside(page, hasTouch);
  await expect(seats).toBeHidden();
  await expect(trip).toBeVisible();
  await outside(page, hasTouch);
  await expect(trip).toBeHidden();
});

test("drawer: a long Body scrolls between what stays, and the page does not", async ({ page, isMobile }) => {
  await page.goto(path);
  await page.getByRole("switch", { name: "Long content" }).check();
  const trigger = button(page, "Open the drawer");
  await trigger.focus();
  const before = await page.evaluate(() => scrollY);
  await trigger.press("Enter");
  const body = page.getByRole("region", { name: "What is in the drawer" });
  await expect(body).toBeVisible();
  expect(await body.evaluate((el) => el.scrollHeight - el.clientHeight)).toBeGreaterThan(0);
  await expect(button(page, "Done")).toBeInViewport();
  // a phone's WebKit takes no wheel
  if (!isMobile) {
    await body.hover();
    for (let turn = 0; turn < 3; turn += 1) await page.mouse.wheel(0, 2000);
    await expect(page.getByText("Shelf Eight. Keep scrolling.")).toBeInViewport();
  }
  expect(await page.evaluate(() => scrollY)).toBe(before);
  await button(page, "Done").click();
  await expect(drawer(page, "A hollow drawer")).toBeHidden();
});

test("drawer: the page in an Indent steps back while one is open", async ({ page }) => {
  await page.goto(path);
  const indent = page.locator('[data-part="drawer-indent"]');
  await expect(indent).toHaveAttribute("data-inactive", "");
  await button(page, "Open the inbox").click();
  await expect(indent).toHaveAttribute("data-active", "");
  await expect(indent).toHaveCSS("scale", "0.96");
  await page.keyboard.press("Escape");
  await expect(indent).toHaveAttribute("data-inactive", "");
  await expect(indent).toHaveCSS("scale", "none");
});

test("drawer: one that is not modal leaves the page usable", async ({ page, hasTouch }) => {
  await page.goto(path);
  const notes = drawer(page, "Field notes");
  await press(button(page, "Show the notes"), hasTouch);
  await expect(notes).toBeVisible();
  await expect(page.locator('[data-part="drawer-backdrop"][data-open]')).toHaveCount(0);
  await outside(page, hasTouch);
  // something else on the page takes a press
  await press(button(page, "Keeps what you type"), hasTouch);
  await expect(drawer(page, "Draft")).toBeVisible();
  await press(button(page, "Close the draft"), hasTouch);
  await expect(notes).toBeVisible();
  await press(button(page, "Close the notes"), hasTouch);
  await expect(notes).toBeHidden();
});

test("drawer: many triggers share one, which is told who asked", async ({ page, hasTouch }) => {
  await page.goto(path);
  await press(button(page, "About the Cactus"), hasTouch);
  await press(button(page, "Water it"), hasTouch);
  await expect(page.getByText("Watered the Cactus")).toBeVisible();
  await button(page, "About the Monstera").press("Enter");
  await expect(drawer(page, "Monstera")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(button(page, "About the Monstera")).toBeFocused();
});

test("drawer: kept mounted, it keeps what was typed and stays out of the way", async ({ page, hasTouch }) => {
  await page.goto(path);
  const text = page.locator('textarea[aria-label="Draft text"]');
  await expect(text).toBeHidden();
  await press(button(page, "Keeps what you type"), hasTouch);
  await text.fill("still here");
  await press(button(page, "Close the draft"), hasTouch);
  await expect(text).toBeHidden();
  // the hidden box takes no press: the page under it does
  await press(button(page, "Keeps what you type"), hasTouch);
  await expect(text).toHaveValue("still here");
});

test("drawer: a disabled trigger opens nothing", async ({ page }) => {
  await page.goto(path);
  await expect(button(page, "Disabled")).toBeDisabled();
  await button(page, "Disabled").click({ force: true });
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("drawer: the anatomy follows the specimen", async ({ page }) => {
  await page.goto(path);
  await page.getByRole("textbox", { name: "Specimen title" }).fill("Your satchel");
  await expect(page.locator('.sheet [data-part="drawer-title"]')).toHaveText("Your satchel");
  await expect(page.locator(".aria")).toContainText('aria-expanded="false"');
  await button(page, "Open the specimen").click();
  await expect(drawer(page, "Your satchel")).toBeVisible();
  await expect(page.locator(".aria")).toContainText('aria-expanded="true"');
  // not modal: the planes still turn while it is open
  await page.getByRole("slider", { name: "Turn" }).fill("10");
  await expect(drawer(page, "Your satchel")).toBeVisible();
});

test("drawer: the playground moves it, lets go of the page and says why it closed", async ({ page }) => {
  await page.goto(path);
  const popup = page.locator(popups);
  const code = page.getByRole("region", { name: "Code for the playground" });
  const tape = page.getByRole("list", { name: "What happened" }).getByRole("listitem");
  const choose = async (label: string, value: string) => {
    await combobox(page, label).click();
    await option(page, value).click();
    await expect(listbox(page)).toBeHidden();
  };

  await choose("Edge", "right");
  await button(page, "Open the drawer").click();
  await expect(popup).toHaveAttribute("data-swipe-direction", "right");
  await page.keyboard.press("Escape");
  await expect(popup).toHaveCount(0);
  await expect(tape).toHaveText(["open: trigger-press", "closed: escape-key"]);
  await expect(code).toContainText('swipeDirection="right"');

  // snap points are for below and above only
  await page.getByRole("switch", { name: "Snap points" }).check();
  await expect(code).not.toContainText("snapPoints");
  await choose("Edge", "bottom");
  await expect(code).toContainText("snapPoints={[0.45, 1]}");

  await choose("Modality", "not modal");
  await expect(code).toContainText("modal={false}");
  await expect(code).toContainText("backdrop={null}");
  await page.getByRole("switch", { name: "Stays on press outside" }).check();
  await button(page, "Open the drawer").click();
  await expect(page.locator('[data-part="drawer-backdrop"][data-open]')).toHaveCount(0);
  await page.mouse.click(8, 8);
  await expect(popup).toHaveCount(1);
  await button(page, "Done").click();
  await expect(tape.last()).toHaveText("closed: close-press");

  await page.getByRole("switch", { name: "Surface" }).uncheck();
  await expect(code).not.toContainText("drawer.css");
});
