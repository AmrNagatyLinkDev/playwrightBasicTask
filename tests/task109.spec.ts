import { test, expect } from '@playwright/test';
import { subMonths, format } from 'date-fns';

// function birthDate(months: number): string{
//   const date = new Date();
//   date.setMonth(date.getMonth() - months);
//   return date.toISOString().split('T')[0];
// }


test('task109', async ({ page }) => {
  await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php');
  await page.getByRole('button', { name: 'Forms' }).click();
  await page.getByRole('link', { name: 'Practice Form' }).click();
  //fill the form
  await page.getByPlaceholder('First Name').fill('Amr');
  await page.getByPlaceholder('name@example.com').fill('Amr.nagaty@linkdev.com');
  await page.locator('#gender').check();
  await page.getByPlaceholder('Enter Mobile Number').fill('1234567890');
  await page.getByPlaceholder('Enter Subject').fill('Math');
  
  const checkboxes = await page.locator('input[type="checkbox"]').all();
  for (const checkbox of checkboxes) {
    await checkbox.check();
  }
  
  //await page.locator('#dob').click();
  
  const dateInput = page.locator('#dob');
  //const dateOfBirth = birthDate(2);
  const todayDate = new Date();
  const numberOfMonths = 2;
  const dateOfBirth = format(subMonths(todayDate,numberOfMonths), 'yyyy-MM-dd');
  await dateInput.click();
  await dateInput.fill(dateOfBirth);
  await expect(dateInput).toHaveValue(dateOfBirth);
  //await page.locator('#picture').setInputFiles('C:/Users/amr.nagaty/Downloads/IMG_20251009_145055.jpg');
  await page.locator('input[name="picture"]').setInputFiles('./Resources/IMG_20251009_145055.jpg');
  await page.screenshot({ path: 'formfilled.png' });

});
