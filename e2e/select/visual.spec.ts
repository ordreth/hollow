import { componentViews } from "../shared";

componentViews("select", async (page) => {
  await page.getByRole("combobox", { name: "Grocery" }).press("Enter");
  return page.locator('[data-part="select-popup"][data-open]');
});
