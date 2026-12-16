import { test, expect } from '@playwright/test';

test('task110', async ({ page }) => {
  await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php');
  await page.getByRole('button', { name: 'Alerts, Frames & Windows' }).click();
  await page.getByRole('link', { name: 'Browser Windows' }).click();
  await page.getByRole('button', { name: 'New Tab' }).click();
  const context = page.context();
  const newPagePromise = context.waitForEvent('page');
  await page.getByRole('button', { name: 'New Tab' }).click();
  const newPage = await newPagePromise;
  await expect(newPage.getByText('New Tab')).toBeVisible();
});
