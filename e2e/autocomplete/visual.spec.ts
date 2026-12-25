import { componentViews } from "../shared";

componentViews("autocomplete", async (page) => {
  await page.getByRole("combobox", { name: "Ingredient" }).press("ArrowDown");
  return page.locator('[data-part="autocomplete-popup"][data-open]');
});
