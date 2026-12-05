const { test, expect } = require('@playwright/test');
const { QuotePage } = require('../pages/QuotePage');
const { testData } = require('../test-data/testData');

test('Verify Health Insurance Quote Generation', async ({ page }) => {

    // Create Page Object
    const quote = new QuotePage(page);

    // Open Health Insurance Quote Page
    await quote.open();

    // Verify page title
    await expect(page).toHaveTitle('Get a quote | InsureHub');

    // Enter insurance details
    await quote.selectInsuranceType(testData.validQuote.insuranceType);
    await quote.enterAge(testData.validQuote.age);
    await quote.selectCity(testData.validQuote.city);
    await quote.selectMembers(testData.validQuote.members);
    await quote.selectCoverAmount(testData.validQuote.coverAmount);
    await quote.setSmokerStatus(testData.validQuote.smoker);

    // Click See Plans
    await quote.clickSeePlans();

    // Verify navigation to plans page
    await expect(page).toHaveURL(/plans\.html/);

    // Verify plans page title
    await expect(page).toHaveTitle('Compare plans | InsureHub');

    // Verify four insurance plans are displayed
    await expect(page.getByText('Showing 4 plans')).toBeVisible();

    await expect(page.getByText('Value Health')).toBeVisible();
    await expect(page.getByText('FamilyFirst Floater')).toBeVisible();
    await expect(page.getByText('Arogya Shield')).toBeVisible();
    await expect(page.getByText('Nova Care Plus')).toBeVisible();

    console.log('Health Insurance Quote Test Passed!');
    console.log('All four insurance plans are displayed successfully.');

});
