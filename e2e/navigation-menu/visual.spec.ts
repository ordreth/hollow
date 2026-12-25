import { componentViews } from "../shared";

componentViews("navigation-menu", async (page) => {
  await page.getByRole("navigation", { name: "Seed library" }).getByRole("button", { name: "Seeds" }).press("Enter");
  return page.locator('[data-part="navigation-menu-popup"][data-open]');
});
