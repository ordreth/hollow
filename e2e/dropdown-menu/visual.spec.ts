import { componentViews } from "../shared";

componentViews("dropdown-menu", async (page) => {
  await page.getByRole("button", { name: "Chart layers" }).press("Enter");
  return page.locator('[data-part="dropdown-menu-positioner"] [data-part="dropdown-menu-popup"][data-open]');
});
