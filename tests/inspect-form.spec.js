
const { test } = require('@playwright/test');

test('Inspect Insurance Form Elements', async ({ page }) => {

    await page.goto(
        'https://jstestingacademy.co.in/qa-apps/insurehub/quote.html?type=health'
    );

    // Inspect input fields
    const inputs = await page.locator('input').evaluateAll(elements => {
        return elements.map(element => ({
            type: element.type,
            id: element.id,
            name: element.name,
            placeholder: element.placeholder,
            value: element.value
        }));
    });

    console.log('INPUT FIELDS:', inputs);

    // Inspect dropdowns
    const dropdowns = await page.locator('select').evaluateAll(elements => {
        return elements.map(element => ({
            id: element.id,
            name: element.name,
            options: Array.from(element.options).map(option => option.text)
        }));
    });

    console.log('DROPDOWNS:', dropdowns);

    // Inspect buttons
    const buttons = await page.locator('button').allTextContents();

    console.log('BUTTONS:', buttons);
});
