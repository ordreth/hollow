import { test } from "@playwright/test";
import { componentViews } from "../shared";

// the calendar opens on today
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-15T12:00:00"));
});

componentViews("date-picker", async (page) => {
  await page.locator(".date-picker-ferry [data-part=date-picker-trigger]").press("Enter");
  return page.locator("[data-date-picker][data-open]");
});
