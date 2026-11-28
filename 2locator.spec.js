
const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto("https://demoqa.com/automation-practice-form");
});

/**
 * locator:- role locator , text locator, label locator, css locator and xpath locator
 */

test("Role Locator", async ({ page }) => {
  const firstBox = page.getByRole("textbox", {
    name: "First Name"
  });

  await firstBox.fill("francis");

  await expect(firstBox).toHaveValue("francis")
});

test("Text locator", async ({ page }) => {
  let data = await page.getByText("Student Registration Form", { exact: true });

  await expect(data).toBeVisible();
});

test("Label Locator", async ({ page }) => {
  const option = page.getByLabel("Male", { exact: true });

  await option.check();

  await expect(option).toBeChecked();
});

test("css/id Locator", async ({ page }) => {
  //1.open website (beforeEach la already irukku)
  //2.execution
  const lastname = page.locator('#lastName');

  await lastname.fill('jayaseelan');
  //3.validation
  await expect(lastname).toHaveValue("jayaseelan");
});

// 5.xpath Locator

test('xpath Locator', async ({ page }) => {

  const email = page.locator("//input[@id='userEmail']");
  await email.fill("fm9732@srmist.edu.in");

  await expect(email).toHaveValue("fm9732@srmist.edu.in");


});

/**
 * page.locator("//button[@id='submit']")
 * page.locator("//span[contains(text(),'Welcome')]")
 */