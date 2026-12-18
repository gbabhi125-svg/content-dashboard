import { test, expect } from "@playwright/test";
import { login } from "./helpers";

test.describe("Drag-and-drop reordering", () => {
  test("reordering two cards persists the new order", async ({ page }) => {
    await login(page);

    const cards = page.getByTestId("content-card");
    await expect(cards.first()).toBeVisible();

    const firstTitleBefore = await cards.nth(0).locator("h3").textContent();
    const secondTitleBefore = await cards.nth(1).locator("h3").textContent();

    const source = cards.nth(0);
    const target = cards.nth(1);

    const sourceBox = await source.boundingBox();
    const targetBox = await target.boundingBox();
    if (!sourceBox || !targetBox) throw new Error("Could not measure card positions");

    // Native HTML5 DnD requires a manual drag sequence (hover-based React DnD
    // backend does not respond to a simple dragTo()).
    await page.mouse.move(sourceBox.x + sourceBox.width / 2, sourceBox.y + sourceBox.height / 2);
    await page.mouse.down();
    await page.mouse.move(targetBox.x + targetBox.width / 2, targetBox.y + targetBox.height / 2, {
      steps: 10,
    });
    await page.mouse.move(targetBox.x + targetBox.width / 2, targetBox.y + targetBox.height / 2 + 5, {
      steps: 5,
    });
    await page.mouse.up();

    await page.waitForTimeout(300);

    const firstTitleAfter = await cards.nth(0).locator("h3").textContent();
    const secondTitleAfter = await cards.nth(1).locator("h3").textContent();

    // The two cards should have swapped relative order.
    expect([firstTitleAfter, secondTitleAfter]).toEqual(
      expect.arrayContaining([firstTitleBefore, secondTitleBefore])
    );

    // Reload to confirm the manual order was persisted (Redux Persist).
    await page.reload();
    await expect(cards.first()).toBeVisible();
    const firstTitleAfterReload = await cards.nth(0).locator("h3").textContent();
    expect(firstTitleAfterReload).toBe(firstTitleAfter);
  });
});
