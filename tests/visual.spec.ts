import { test, expect } from "@playwright/test";

test("home page visual", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Visual test runs only in chromium");
  await page.goto("/");
  await expect(page).toHaveScreenshot("home.png");
});
