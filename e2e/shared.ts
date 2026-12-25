import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import known from "./known-violations.json" with { type: "json" };
import { consumerPort } from "./ports";

export const schemes = ["light", "dark"] as const;

// ---- the gallery

/**
 * The serious violations. Not looked for in Firefox: in Playwright's build, axe in a page that was searched by role
 * and name can crash the tab, on plain HTML too. The rules read the DOM, and Chromium, WebKit and the phone run them.
 */
export const serious = async (builder: AxeBuilder, accepted: string[] = []): Promise<string[]> =>
  test.info().project.name === "firefox"
    ? []
    : (await builder.analyze()).violations
        .filter((v) => ["serious", "critical"].includes(v.impact ?? "") && !accepted.includes(v.id))
        .map((v) => `${v.id}: ${v.help} (${v.nodes[0]?.target})`);

export const combobox = (page: Page, name: string) => page.getByRole("combobox", { name, exact: true });
export const option = (page: Page, name: string) => page.getByRole("option", { name, exact: true });
export const listbox = (page: Page) => page.getByRole("listbox");

/** Still, so that nothing is checked halfway through an entrance. */
export const standStill = (): void =>
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
  });

/** What every screen of the gallery owes: no serious violation, nothing wider than the screen, nothing thrown. */
export function pageChecks(path: string): void {
  for (const colorScheme of schemes) {
    test(`no serious accessibility violation: ${path} (${colorScheme})`, async ({ page }) => {
      test.slow(true, "axe walks a whole page with all code open");
      await page.emulateMedia({ colorScheme });
      await page.goto(path);
      await expect(page.locator("h1")).toBeVisible();
      const hidden = page.getByRole("button", { name: "Show the code" });
      while (await hidden.count()) await hidden.first().click();
      // known-violations.json is a debt list: it only shrinks.
      const accepted = (known as Record<string, string[]>)[path] ?? [];
      expect(await serious(new AxeBuilder({ page }), accepted)).toEqual([]);
    });
  }

  test(`nothing is wider than the screen, and nothing throws: ${path}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
    await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

// ---- screenshots

export const scrollTo = (page: Page, id: string) =>
  page.locator(`#${id}`).evaluate((el) => el.scrollIntoView({ behavior: "instant" }));

export async function openStill(page: Page, path: string): Promise<void> {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(path);
  await expect(page.locator("h1")).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
}

/**
 * The screenshots of a component's page. `popup` opens something and returns it, for one of its own. The list of
 * components at the top is hidden: it changes when another component is built.
 */
export function componentViews(slug: string, popup?: (page: Page) => Promise<ReturnType<Page["locator"]>>): void {
  const path = `/__ui.html#/${slug}`;
  const shot = { style: ".top nav { visibility: hidden }" };
  const open = async (page: Page) => {
    await openStill(page, path);
    await page.addStyleTag({ content: shot.style });
  };

  for (const colorScheme of schemes) {
    test.describe(colorScheme, () => {
      test.use({ colorScheme });

      for (const section of [undefined, "anatomy", "playground", "examples"]) {
        const name = section ? `${slug}-${section}` : slug;
        test(`${name}, ${colorScheme}`, async ({ page }) => {
          await open(page);
          if (section) await scrollTo(page, section);
          await expect(page).toHaveScreenshot(`${name}-${colorScheme}.png`);
        });
      }

      test(`${slug} on a narrow screen, ${colorScheme}`, async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await open(page);
        await scrollTo(page, "anatomy");
        await expect(page).toHaveScreenshot(`${slug}-narrow-anatomy-${colorScheme}.png`);
      });

      if (popup) {
        test(`${slug}, open, ${colorScheme}`, async ({ page }) => {
          await open(page);
          await expect(await popup(page)).toHaveScreenshot(`${slug}-popup-${colorScheme}.png`);
        });
      }
    });
  }
}

// ---- the packed package in a blank app under `default-src 'self'`: see consumer/build.mjs

export const app = (query = ""): string => `http://localhost:${consumerPort}/?csp=strict${query}`;
export const appWithoutProvider: string = `http://localhost:${consumerPort}/`;

/** What the policy refused and what was asked of another host while `use` ran the components. */
export async function violations(page: Page, url: string, use: () => Promise<void>) {
  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", (event) => {
      document.documentElement.dataset.violation = `${event.violatedDirective} ${event.blockedURI}`;
    });
  });
  const outside: string[] = [];
  page.on("request", (request) => {
    if (!request.url().startsWith(`http://localhost:${consumerPort}/`)) outside.push(request.url());
  });
  await page.goto(url);
  await use();
  return { outside, violation: await page.locator("html").getAttribute("data-violation") };
}

export const insideNarrowScreen = (page: Page, popup: string) =>
  expect
    .poll(async () => {
      const box = await page.locator(`[data-part="${popup}"][data-open]`).boundingBox();
      return box !== null && box.x >= 0 && box.x + box.width <= 320;
    })
    .toBe(true);

export const nodeCount = (page: Page) => page.evaluate(() => document.getElementsByTagName("*").length);
