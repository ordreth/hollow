import { componentViews } from "../shared";

componentViews("drawer", async (page) => {
  await page.getByRole("button", { name: "Check out" }).press("Enter");
  return page.locator('[data-part="drawer-popup"][data-open]');
});
