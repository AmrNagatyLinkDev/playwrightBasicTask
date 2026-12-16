import { test, expect } from '@playwright/test';

test('task104', async ({ page }) => {
  await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php');
  await page.getByRole('link', { name: 'Web Tables' }).click();
  await page.getByRole('button', { name: 'Add' }).click();
  //fill the form
  await page.getByPlaceholder('First Name').fill('Amr');
  await page.getByPlaceholder('Last Name').fill('Nagaty');
  await page.getByPlaceholder('Enter Email').fill('Amr.nagaty@linkdev.com');
  await page.getByPlaceholder('Enter Age').fill('1234');
  await page.getByPlaceholder('Enter Salary').fill('12345678901234567890');
  await page.getByPlaceholder('Enter Department').fill('Link');
  //take screenshot
  await page.screenshot({ path: 'screenshot.png' });
  //click the login button
  await page.getByRole('button', { name: 'Login' }).click();
  //take screenshot after add
  await page.screenshot({ path: 'screenshotadded.png' });
  //loop to count the remaining trashicons and delete each
  const deleteIcons = page.locator('svg.fa-trash');

  while (await deleteIcons.count() > 0) {
      await deleteIcons.first().click();
  }

  await expect(deleteIcons).toHaveCount(0);
  //take screenshot after delete all
  await page.screenshot({ path: 'screenshotalldeleted.png' });
  await expect(page.locator('table tbody tr')).toHaveCount(0);
});