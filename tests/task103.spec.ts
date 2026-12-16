import { test, expect } from '@playwright/test';

test('task103', async ({ page }) => {
  await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php');
  await page.getByRole('link', { name: 'Radio Button' }).click();
  await page.locator('input[name="tab"][value="igotthree"]').check();
  await expect(page.locator('#check1')).toContainText('You have checked Impressive');
});