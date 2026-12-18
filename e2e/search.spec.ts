import { test, expect } from "@playwright/test";
import { login } from "./helpers";

test.describe("Search", () => {
  test("filters the personalized feed as the user types", async ({ page }) => {
    await login(page);

    const searchBox = page.getByRole("searchbox", { name: /search content/i });
    await expect(searchBox).toBeVisible();

    const grid = page.getByTestId("content-grid");
    await expect(grid).toBeVisible();

    await searchBox.fill("Breakthrough");

    // Debounced search: wait for the feed to settle, then every visible
    // card title should include the search term.
    await page.waitForTimeout(600);

    const cardTitles = page.getByTestId("content-card").locator("h3");
    const count = await cardTitles.count();

    if (count > 0) {
      for (let i = 0; i < count; i++) {
        await expect(cardTitles.nth(i)).toContainText(/breakthrough/i);
      }
    } else {
      await expect(page.getByTestId("empty-state")).toBeVisible();
    }
  });

  test("clearing the search restores the full feed", async ({ page }) => {
    await login(page);
    const searchBox = page.getByRole("searchbox", { name: /search content/i });

    await searchBox.fill("zzzzznoresults");
    await page.waitForTimeout(600);
    await expect(page.getByTestId("empty-state")).toBeVisible();

    await page.getByRole("button", { name: /clear search/i }).click();
    await page.waitForTimeout(600);

    await expect(page.getByTestId("content-grid")).toBeVisible();
    await expect(page.getByTestId("content-card").first()).toBeVisible();
  });
});
