import { Page, expect } from "@playwright/test";

export async function login(page: Page) {
  await page.goto("/");
  await page.getByLabel("Name").fill("Test User");
  await page.getByLabel("Email").fill("test.user@example.com");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByTestId("content-grid")).toBeVisible();
}
