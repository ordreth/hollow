import { test } from "@playwright/test";
import { componentViews } from "../shared";

// the months shown follow today
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-15T12:00:00"));
});

componentViews("calendar");
