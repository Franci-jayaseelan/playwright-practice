const { test, expect } = require('@playwright/test');

test('fill the pratise form', async ({ page }) => {

  //step1 : open website
  await page.goto("https://demoqa.com/automation-practice-form");

  //step2 : fill the form
  await page.locator('#firstName').fill("Fancis");
  await page.locator('#lastName').fill("jayaseelan");
  await page.locator('#userEmail').fill("fm9732@srmist.edu.in");

  await page.getByLabel('Male', { exact: true }).check();

  await page.getByPlaceholder("Mobile Number").fill("8220261513");
  await page.locator('#dateOfBirthInput').click();

  await page.locator('.react-datepicker__month-select').selectOption('0');
  await page.locator('.react-datepicker__year-select').selectOption('2000');
  await page.locator(`.react-datepicker__day:not(.react-datepicker__day--outside-month):text-is("10")`).click();

  await expect(page.locator('#dateOfBirthInput')).toHaveValue("10 Jan 2000");

  await page.locator('#subjectsInput').fill("English");
   await page.getByText('English',{exact:true }).click();

  await page.getByLabel('Sports', { exact: true }).check();

  await page.locator('#currentAddress').fill("141,santhi bangalore");

  await page.locator('#state').click();
  await page.getByText("NCR", { exact: true }).click();

  await page.locator('#city').click();
  await page.getByText('Delhi', { exact: true }).click();

  await page.locator('#submit').click();

  //step3 : validation
  const dialogData = page.getByRole('dialog');

  await expect(dialogData.getByText('Thanks for submitting the form')).toBeVisible();

})