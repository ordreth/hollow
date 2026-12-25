import { componentViews } from "../shared";

componentViews("preview-card", async (page) => {
  await page.getByRole("link", { name: "setting the tide by hand" }).focus();
  return page.locator('[data-part="preview-card-positioner"] [data-part="preview-card-popup"][data-open]');
});
