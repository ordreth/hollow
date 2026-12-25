import { componentViews } from "../shared";

componentViews("popover", async (page) => {
  await page.getByRole("button", { name: "Tide times", exact: true }).press("Enter");
  return page.locator('[data-part="popover-positioner"] [data-part="popover-popup"][data-open]');
});
