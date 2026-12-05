const { test, expect } = require('@playwright/test');

const url = 'https://jstestingacademy.co.in/qa-apps/insurehub/quote.html?type=health';

test.describe('Health Insurance Negative Testing', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto(url);
    });

    // Test Case 1: Submit empty form
    test('Verify validation when submitting empty form', async ({ page }) => {

        await page.getByRole('button', { name: 'See plans' }).click();

        await expect(page.getByText('Choose a city', { exact: true })).toBeVisible();
        await expect(page.getByText('Enter the age', { exact: true })).toBeVisible();

    });

    // Test Case 2: Submit without selecting city
    test('Verify validation when city is not selected', async ({ page }) => {

        await page.locator('#age').fill('30');

        await page.getByRole('button', { name: 'See plans' }).click();

        await expect(page.getByText('Choose a city', { exact: true })).toBeVisible();

    });

    // Test Case 3: Submit without entering age
    test('Verify validation when age is empty', async ({ page }) => {

        await page.locator('#cover-city').selectOption({ label: 'Hyderabad' });

        await page.getByRole('button', { name: 'See plans' }).click();

        await expect(page.getByText('Enter the age', { exact: true })).toBeVisible();

    });

    // Test Case 4: Age below minimum
    test('Verify validation when age is below 18', async ({ page }) => {

        await page.locator('#age').fill('17');
        await page.locator('#cover-city').selectOption({ label: 'Hyderabad' });

        await page.getByRole('button', { name: 'See plans' }).click();

        await expect(
            page.getByText('The policy holder must be 18 or older', { exact: true })
        ).toBeVisible();

    });

    // Test Case 5: Age above maximum
    test('Verify validation when age is above 80', async ({ page }) => {

        await page.locator('#age').fill('81');
        await page.locator('#cover-city').selectOption({ label: 'Hyderabad' });

        await page.getByRole('button', { name: 'See plans' }).click();

        await expect(
            page.getByText('We cannot cover anyone over 80', { exact: true })
        ).toBeVisible();

    });

});
