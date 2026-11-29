import { test, expect } from '@playwright/test';

test('User can log in and see the correct dashboard', async ({ page }) => {
  await page.goto('/login');
  
  // Click the Admin login button
  await page.click('text=Login as Platform Admin');
  
  // Wait for the URL to change to /platform
  await page.waitForURL('**/platform');
  
  // Use getByRole to be specific about which h1 we want
  await expect(page.getByRole('heading', { name: 'Platform Administrator Dashboard' })).toBeVisible();
});