import { test, expect } from '@playwright/test';

test('task title', async ({ page }) => {
  await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Selenium/);
});
