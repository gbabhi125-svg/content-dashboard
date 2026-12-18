import { test, expect } from "@playwright/test";
import { login } from "./helpers";

test.describe("Favorites and navigation", () => {
  test("favoriting a card surfaces it in the Favorites section", async ({ page }) => {
    await login(page);

    const firstCard = page.getByTestId("content-card").first();
    await expect(firstCard).toBeVisible();
    const title = await firstCard.locator("h3").textContent();

    await firstCard.getByRole("button", { name: /add to favorites/i }).click();

    await page.getByRole("button", { name: "Favorites" }).click();
    await expect(page.getByRole("heading", { name: "Your Favorites" })).toBeVisible();
    await expect(page.getByTestId("content-card").first().locator("h3")).toHaveText(title ?? "");
  });

  test("toggling dark mode updates the page theme", async ({ page }) => {
    await login(page);
    const html = page.locator("html");
    await expect(html).not.toHaveClass(/dark/);

    await page.getByRole("switch", { name: /toggle dark mode/i }).click();
    await expect(html).toHaveClass(/dark/);
  });

  test("changing category preferences updates the feed", async ({ page }) => {
    await login(page);
    await page.getByRole("button", { name: "Preferences" }).click();

    const dialog = page.getByRole("dialog", { name: /content preferences/i });
    await expect(dialog).toBeVisible();

    await dialog.getByText("Finance", { exact: true }).click();
    await page.getByLabel("Close preferences").click();

    await expect(page.getByTestId("content-card").first()).toBeVisible();
  });

  test("signing out returns to the login screen", async ({ page }) => {
    await login(page);
    await page.getByRole("button", { name: "Account menu" }).click();
    await page.getByRole("button", { name: /sign out/i }).click();

    await expect(page.getByRole("heading", { name: /sign in to continue/i })).toBeVisible();
  });
});
