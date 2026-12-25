import { componentViews } from "../shared";

componentViews("dialog", async (page) => {
  await page.getByRole("button", { name: "Archive project" }).press("Enter");
  return page.locator('[data-part="dialog-popup"][data-open]');
});
