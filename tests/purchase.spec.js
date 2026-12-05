
const { test, expect } = require('@playwright/test');
const { QuotePage } = require('../pages/QuotePage');
const { testData } = require('../test-data/testData');

test.describe('Insurance Proposal Form Testing', () => {

    test.beforeEach(async ({ page }) => {
        const quotePage = new QuotePage(page);

        await quotePage.open();
        await quotePage.selectInsuranceType(testData.validQuote.insuranceType);
        await quotePage.enterAge(testData.validQuote.age);
        await quotePage.selectCity(testData.validQuote.city);
        await quotePage.selectMembers(testData.validQuote.members);
        await quotePage.selectCoverAmount(testData.validQuote.coverAmount);
        await quotePage.setSmokerStatus(testData.validQuote.smoker);
        await quotePage.clickSeePlans();

        await page.getByRole('button', {
            name: 'Buy this plan'
        }).first().click();

        await expect(page).toHaveURL(/proposal\.html/);
    });

    // Test 1: Verify proposal form is displayed
    test('Verify proposal form is displayed', async ({ page }) => {

        await expect(page.getByText('Proposal form')).toBeVisible();

        await expect(page.locator('#holder-name')).toBeVisible();
        await expect(page.locator('#holder-dob')).toBeVisible();
        await expect(page.locator('#holder-email')).toBeVisible();
        await expect(page.locator('#holder-mobile')).toBeVisible();
        await expect(page.locator('#holder-pan')).toBeVisible();
        await expect(page.locator('#holder-pin')).toBeVisible();
        await expect(page.locator('#nominee-name')).toBeVisible();

        await expect(
            page.getByRole('button', { name: 'Continue to payment' })
        ).toBeVisible();
    });

    // Test 2: Verify empty form validation
    test('Verify required field validation on empty form', async ({ page }) => {

        await page.getByRole('button', {
            name: 'Continue to payment'
        }).click();

        const errors = [
            'Enter the full name',
            'Enter the date of birth',
            'Enter a valid email address',
            'Enter a 10 digit mobile number',
            'PAN must look like ABCDE1234F',
            'Enter a 6 digit PIN code',
            'Enter the nominee name',
            'Choose the nominee relationship',
            'Accept the declaration to continue'
        ];

        for (const error of errors) {
            await expect(
                page.getByText(error, { exact: true })
            ).toBeVisible();
        }

        await expect(page).toHaveURL(/proposal\.html/);
    });

    // Test 3: Invalid email
    test('Verify invalid email validation', async ({ page }) => {

        await page.locator('#holder-email').fill('invalidemail');

        await page.getByRole('button', {
            name: 'Continue to payment'
        }).click();

        await expect(
            page.getByText('Enter a valid email address', { exact: true })
        ).toBeVisible();
    });

    // Test 4: Invalid mobile number
    test('Verify invalid mobile number validation', async ({ page }) => {

        await page.locator('#holder-mobile').fill('12345');

        await page.getByRole('button', {
            name: 'Continue to payment'
        }).click();

        await expect(
            page.getByText('Enter a 10 digit mobile number', { exact: true })
        ).toBeVisible();
    });

    // Test 5: Invalid PAN
    test('Verify invalid PAN validation', async ({ page }) => {

        await page.locator('#holder-pan').fill('12345');

        await page.getByRole('button', {
            name: 'Continue to payment'
        }).click();

        await expect(
            page.getByText('PAN must look like ABCDE1234F', { exact: true })
        ).toBeVisible();
    });

    // Test 6: Invalid PIN code
    test('Verify invalid PIN code validation', async ({ page }) => {

        await page.locator('#holder-pin').fill('123');

        await page.getByRole('button', {
            name: 'Continue to payment'
        }).click();

        await expect(
            page.getByText('Enter a 6 digit PIN code', { exact: true })
        ).toBeVisible();
    });

    // Test 7: Successful proposal form submission
    test('Verify successful proposal form submission', async ({ page }) => {

        // Customer details
        await page.locator('#holder-name').fill('Test Customer');
        await page.locator('#holder-dob').fill('1996-01-15');
        await page.locator('#holder-email').fill('testcustomer@example.com');
        await page.locator('#holder-mobile').fill('9876543210');
        await page.locator('#holder-pan').fill('ABCDE1234F');
        await page.locator('#holder-pin').fill('500001');

        // Nominee details
        await page.locator('#nominee-name').fill('Test Nominee');
        await page.locator('select').selectOption({ label: 'Spouse' });

        // Accept declaration
        await page.locator('#accept-terms').check();

        // Submit proposal form
        await page.getByRole('button', {
            name: 'Continue to payment'
        }).click();

        // Display next page details
        console.log('After submission URL:', page.url());
        console.log(
            'Next page content:',
            await page.locator('body').innerText()
        );

    });

});
