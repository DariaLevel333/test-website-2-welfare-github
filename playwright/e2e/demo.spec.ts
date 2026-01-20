import { test, expect } from "@playwright/test";
import { levelAnalyze } from "@level-ci/a11y-playwright";

test.describe('navigation', () => {
  test('should have the right text in the headline', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('.text-center h1[data-scrollax]')).toContainText(/Doing Nothing is Not An Option of Our Life/);
    await levelAnalyze(page);
  });
});