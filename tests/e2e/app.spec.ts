import { test, expect } from '@playwright/test';

test.describe('Application E2E Tests', () => {
  test('should load the homepage', async ({ page }) => {
    await page.goto('/');

    // Check if the page loaded
    await expect(page).toHaveTitle(/App/);
  });

  test('should navigate between pages', async ({ page }) => {
    await page.goto('/');

    // Example navigation test
    // await page.click('a[href="/about"]');
    // await expect(page).toHaveURL(/.*about/);
  });
});
