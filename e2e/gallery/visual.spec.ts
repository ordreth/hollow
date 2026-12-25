import { expect, test } from "@playwright/test";
import { openStill, schemes, scrollTo } from "../shared";

// Baselines are made and compared in the dev shell (`pnpm run test:visual --update-snapshots` for a wanted change).
// Views and not whole pages: the scene behind is fixed to the screen. Motion is reduced, so it stands still.
// These show the whole collection, so they change with every component. Each component's own are in its folder.
for (const colorScheme of schemes) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme });

    test(`home, ${colorScheme}`, async ({ page }) => {
      await openStill(page, "/__ui.html");
      await expect(page).toHaveScreenshot(`home-${colorScheme}.png`);
      await scrollTo(page, "collection");
      await expect(page).toHaveScreenshot(`collection-${colorScheme}.png`);
    });

    test(`narrow screen, ${colorScheme}`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await openStill(page, "/__ui.html");
      await expect(page).toHaveScreenshot(`narrow-${colorScheme}.png`);
    });
  });
}
