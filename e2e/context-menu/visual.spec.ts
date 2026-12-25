import { componentViews } from "../shared";

componentViews("context-menu", async (page) => {
  await page.locator('[data-part="context-menu-trigger"][aria-label="Garden bed"]').press("Shift+F10");
  return page.locator('[data-part="context-menu-positioner"] [data-part="context-menu-popup"][data-open]');
});
