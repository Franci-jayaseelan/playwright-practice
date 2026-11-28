const { test, expect } = require('@playwright/test');

test('first test - open website and check title', async ({ page }) => {
  // 1. open website
  await page.goto('https://demoqa.com/automation-practice-form');

  // 2. validation
  await expect(page).toHaveURL('https://demoqa.com/automation-practice-form');
});