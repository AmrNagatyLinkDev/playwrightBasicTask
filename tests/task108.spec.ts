import { test, expect } from '@playwright/test';

test('task108', async ({ page }) => {
  await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php');
  await page.getByRole('link', { name: 'Dynamic Properties' }).click();
  await page.getByRole('button', { name: 'Color Change' }).click();
  await expect(page.locator('#visibleAfter')).toBeVisible({timeout: 10000});

});
