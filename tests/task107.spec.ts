import { test, expect } from '@playwright/test';

test('task107', async ({ page }) => {
  await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php');
  await page.getByRole('link', { name: 'Upload and Download' }).click();
  await page.locator('#uploadFile').setInputFiles('./Resources/chapter2.pdf');
  await page.screenshot({ path: 'fileupload.png' });

});