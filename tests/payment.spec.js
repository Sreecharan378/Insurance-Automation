
const { test, expect } = require('@playwright/test');
const { QuotePage } = require('../pages/QuotePage');
const { testData } = require('../test-data/testData');

test.describe('Insurance Payment Page Testing', () => {

    test.beforeEach(async ({ page }) => {

        // Step 1: Generate insurance quote
        const quotePage = new QuotePage(page);

        await quotePage.open();
        await quotePage.selectInsuranceType(testData.validQuote.insuranceType);
        await quotePage.enterAge(testData.validQuote.age);
        await quotePage.selectCity(testData.validQuote.city);
        await quotePage.selectMembers(testData.validQuote.members);
        await quotePage.selectCoverAmount(testData.validQuote.coverAmount);
        await quotePage.setSmokerStatus(testData.validQuote.smoker);
        await quotePage.clickSeePlans();

        // Step 2: Select insurance plan
        await page.getByRole('button', {
            name: 'Buy this plan'
        }).first().click();

        // Step 3: Fill proposal form
        await page.locator('#holder-name').fill('Test Customer');
        await page.locator('#holder-dob').fill('1996-01-15');
        await page.locator('#holder-email').fill('testcustomer@example.com');
        await page.locator('#holder-mobile').fill('9876543210');
        await page.locator('#holder-pan').fill('ABCDE1234F');
        await page.locator('#holder-pin').fill('500001');
        await page.locator('#nominee-name').fill('Test Nominee');
        await page.locator('select').selectOption({ label: 'Spouse' });
        await page.locator('#accept-terms').check();

        // Step 4: Navigate to payment page
        await page.getByRole('button', {
            name: 'Continue to payment'
        }).click();

        await expect(page).toHaveURL(/payment\.html/);
    });

    // Test 1: Verify payment page elements
    test('Verify payment page elements', async ({ page }) => {

        await expect(page).toHaveTitle('Payment | InsureHub');

        await expect(
            page.getByText('Payment', { exact: true }).first()
        ).toBeVisible();

        await expect(page.locator('#mode-annual')).toBeAttached();
        await expect(page.locator('#mode-half')).toBeAttached();
        await expect(page.locator('#mode-monthly')).toBeAttached();

        await expect(page.locator('#discount-code')).toBeAttached();

        await expect(page.locator('#pay-card')).toBeAttached();
        await expect(page.locator('#pay-upi')).toBeAttached();
        await expect(page.locator('#pay-net')).toBeAttached();

        await expect(
            page.getByRole('button', { name: 'Apply' })
        ).toBeVisible();

        await expect(
            page.getByRole('button', { name: 'Pay and issue policy' })
        ).toBeVisible();

        await expect(page.getByTestId('pay-total')).toHaveText('₹4,342');
    });

    // Test 2: Verify payment frequency options
    test('Verify payment frequency options', async ({ page }) => {

        await page.locator('#mode-annual').check();
        await expect(page.locator('#mode-annual')).toBeChecked();

        await page.locator('#mode-half').check();
        await expect(page.locator('#mode-half')).toBeChecked();

        await page.locator('#mode-monthly').check();
        await expect(page.locator('#mode-monthly')).toBeChecked();
    });

    // Test 3: Verify payment method options
    test('Verify payment method options', async ({ page }) => {

        await page.locator('#pay-card').check();
        await expect(page.locator('#pay-card')).toBeChecked();

        await page.locator('#pay-upi').check();
        await expect(page.locator('#pay-upi')).toBeChecked();

        await page.locator('#pay-net').check();
        await expect(page.locator('#pay-net')).toBeChecked();
    });

    // Test 4: Verify empty payment validation
    test('Verify validation when submitting empty payment details', async ({ page }) => {

        await page.getByRole('button', {
            name: 'Pay and issue policy'
        }).click();

        await expect(
            page.getByText('Enter a 16 digit card number', { exact: true })
        ).toBeVisible();

        await expect(
            page.getByText('Enter the 3 digit CVV', { exact: true })
        ).toBeVisible();

        await expect(page).toHaveURL(/payment\.html/);
    });

    // Test 5: Verify invalid card number validation
    test('Verify invalid card number validation', async ({ page }) => {

        await page.locator('#card-number').fill('12345');
        await page.locator('#card-cvv').fill('123');

        await page.getByRole('button', {
            name: 'Pay and issue policy'
        }).click();

        await expect(
            page.getByText('Enter a 16 digit card number', { exact: true })
        ).toBeVisible();
    });

    // Test 6: Verify invalid CVV validation
    test('Verify invalid CVV validation', async ({ page }) => {

        await page.locator('#card-number').fill('4111111111111111');
        await page.locator('#card-cvv').fill('12');

        await page.getByRole('button', {
            name: 'Pay and issue policy'
        }).click();

        await expect(
            page.getByText('Enter the 3 digit CVV', { exact: true })
        ).toBeVisible();
    });

    // Test 7: Verify invalid UPI ID validation
    test('Verify invalid UPI ID validation', async ({ page }) => {

        await page.locator('#pay-upi').check();
        await page.locator('#upi-id').fill('invalidupi');

        await page.getByRole('button', {
            name: 'Pay and issue policy'
        }).click();

        await expect(
            page.getByText('Enter a UPI ID like name@bank', { exact: true })
        ).toBeVisible();
    });

    // Test 8: Verify invalid discount code validation
    test('Verify invalid discount code validation', async ({ page }) => {

        await page.locator('#discount-code').fill('INVALID123');

        await page.getByRole('button', {
            name: 'Apply'
        }).click();

        await expect(
            page.getByText('That code is not valid.', { exact: true })
        ).toBeVisible();
    });

    // Test 9: Verify SAVE10 discount calculation
    test('Verify SAVE10 discount calculation', async ({ page }) => {

        await page.locator('#discount-code').fill('SAVE10');

        await page.getByRole('button', {
            name: 'Apply'
        }).click();

        await expect(
            page.getByText(
                'SAVE10 applied: 10% off the premium.',
                { exact: true }
            )
        ).toBeVisible();

        await expect(
            page.getByText('-₹368', { exact: true })
        ).toBeVisible();

        await expect(
            page.getByTestId('pay-total')
        ).toHaveText('₹3,908');
    });

    // Test 10: Verify FIRSTYEAR discount calculation
    test('Verify FIRSTYEAR discount calculation', async ({ page }) => {

        await page.locator('#discount-code').fill('FIRSTYEAR');

        await page.getByRole('button', {
            name: 'Apply'
        }).click();

        await expect(
            page.getByText(
                'FIRSTYEAR applied: 15% off the premium.',
                { exact: true }
            )
        ).toBeVisible();

        await expect(
            page.getByText('-₹552', { exact: true })
        ).toBeVisible();

        await expect(
            page.getByTestId('pay-total')
        ).toHaveText('₹3,691');
    });

});
