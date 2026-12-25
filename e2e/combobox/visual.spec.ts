import { componentViews } from "../shared";

componentViews("combobox", async (page) => {
  await page.getByRole("combobox", { name: "Grocery" }).press("ArrowDown");
  return page.locator('[data-part="combobox-popup"][data-open]');
});
