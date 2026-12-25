import { componentViews } from "../shared";

componentViews("tooltip", async (page) => {
  await page.getByRole("link", { name: "Search the docs" }).focus();
  return page.locator('[data-part="tooltip-positioner"] [data-part="tooltip-popup"][data-open]');
});
