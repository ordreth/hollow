import { componentViews } from "../shared";

componentViews("alert-dialog", async (page) => {
  await page.getByRole("button", { name: "Delete project" }).press("Enter");
  return page.locator('[data-part="alert-dialog-popup"][data-open]');
});
