import { test, expect } from '@playwright/test';

test('task106', async ({ page }) => {
  await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php');
  await page.locator('a[href="links.php"]').click();
  //await page.getByRole('link', { name: 'Links' }).click();
  await page.locator('#not-found').click();
  await expect(page.locator('.nfound')).toContainText('Link has responded with staus 404 and status text Not Found');
  const context = page.context();
  const newPagePromise = context.waitForEvent('page');
  await page.locator('a[href="https://www.tutorialspoint.com/index.htm"]').click();
  const newPage = await newPagePromise;
  await expect(newPage.getByText('Login')).toBeVisible();
});