import { componentViews } from "../shared";

componentViews("menubar", async (page) => {
  await page.locator('[data-part="menubar-trigger"]').getByText("File", { exact: true }).press("Enter");
  return page.locator('[data-part="menubar-positioner"] [data-part="menubar-popup"][data-open]');
});
