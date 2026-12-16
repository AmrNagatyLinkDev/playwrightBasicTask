import { test, expect } from '@playwright/test';

test('task114', async ({ page }) => {
  await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php');
  await page.getByRole('button', { name: 'Widgets' }).click();
  await page.getByRole('link', { name: 'Auto Complete' }).click();
  await page.locator('#tags').fill('a');
  // Wait for suggestions and select Haskell
  await page.getByText('Haskell', { exact: true }).click();
  await page.screenshot({ path: 'Haskell.png' });
});