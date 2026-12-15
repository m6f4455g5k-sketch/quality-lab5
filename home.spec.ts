import { test, expect } from "@playwright/test";

test("home page has title and heading", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Тестовый сайт");
  await expect(
    page.getByRole("heading", { name: "Тестовый сайт" }),
  ).toBeVisible();
});

test("button is visible", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Подробнее" })).toBeVisible();
});
