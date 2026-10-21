import { test, expect, Locator } from '@playwright/test';

test('Test1', async ({ page }) => {


    await page.goto('https://logicnextgen.com/projects/logiccart/upload/index.php?route=account/register&language=en-gb');

    // Locate Continue button
    const continueButton = page.getByRole('button', {name: 'Continue'});
    await continueButton.click();


});