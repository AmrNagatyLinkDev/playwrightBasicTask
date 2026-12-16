import { test, expect } from '@playwright/test';

test('task105', async ({ page }) => {
  await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php');
  await page.getByRole('link', { name: 'Buttons' }).click();
  await page.locator('button.btn-primary').click();
  //await page.getByRole('button', { name: 'Click Me' }).click();
  //assert the div visability and the text msg
  await expect(page.locator('#welcomeDiv')).toBeVisible();
  await expect(page.locator('#welcomeDiv')).toHaveText('You have done a dynamic click');
});
