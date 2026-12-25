import { componentViews } from "../shared";

componentViews("toast", async (page) => {
  await page.getByRole("button", { name: "Delete the letter" }).press("Enter");
  return page.locator('[aria-label="Letter news"] [data-part="toast-root"]');
});
