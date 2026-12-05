const { test, expect } = require('@playwright/test');
const { QuotePage } = require('../pages/QuotePage');
const { testData } = require('../test-data/testData');

test.describe('Health Insurance Plan Comparison', () => {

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

        await expect(page).toHaveURL(/plans\.html/);
    });

    test('Verify all four insurance plans are displayed', async ({ page }) => {

        await expect(page.getByText('Showing 4 plans')).toBeVisible();

        await expect(page.getByText('Value Health')).toBeVisible();
        await expect(page.getByText('FamilyFirst Floater')).toBeVisible();
        await expect(page.getByText('Arogya Shield')).toBeVisible();
        await expect(page.getByText('Nova Care Plus')).toBeVisible();

    });

    test('Verify insurance plan prices', async ({ page }) => {

        await expect(page.getByText('₹3,680')).toBeVisible();
        await expect(page.getByText('₹4,715')).toBeVisible();
        await expect(page.getByText('₹5,520')).toBeVisible();
        await expect(page.getByText('₹6,440')).toBeVisible();

    });

    test('Verify user can select an insurance plan', async ({ page }) => {

        const buyButtons = page.getByRole('button', {
            name: 'Buy this plan'
        });

        await expect(buyButtons).toHaveCount(4);

        // Click Buy this plan for the first insurance plan
        await buyButtons.first().click();

        // Capture the resulting page details
        console.log('Current URL:', page.url());
        console.log('Page Title:', await page.title());

        console.log(
            'Page Content:',
            (await page.locator('body').innerText()).slice(0, 1500)
        );

    });

});
