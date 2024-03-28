import { test, expect } from '@playwright/test';

test('should have the right text in the headline', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('.text-center h1[data-scrollax]')).toContainText(/Doing Nothing is Not An Option of Our Life/);
});
