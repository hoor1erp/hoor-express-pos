import { test, expect } from '@playwright/test';

test('HOOR ONE POS loads successfully', async ({ page }) => {
  // Navigate to the app
  await page.goto('/');
  
  // Check that the page loaded
  await expect(page).toHaveTitle(/HOOR ONE POS/i);
  
  // Check for main layout elements
  const header = page.locator('header');
  await expect(header).toBeVisible();
  
  // Check for business logo/brand
  const logo = page.locator('[class*="BrandLogo"], [class*="brand"]');
  await expect(logo.first()).toBeVisible();
});

test('Login page loads correctly', async ({ page }) => {
  await page.goto('/login');
  
  // Check login form elements
  const emailInput = page.locator('input[type="email"]');
  const passwordInput = page.locator('input[type="password"]');
  const submitButton = page.locator('button[type="submit"]');
  
  await expect(emailInput).toBeVisible();
  await expect(passwordInput).toBeVisible();
  await expect(submitButton).toBeVisible();
});
