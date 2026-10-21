import { test, expect, Locator } from '@playwright/test';



// Locate Continue button---  Auto wait machnism will wait for the button to be visible and enabled before clicking it.
    /*

    Exist in the DOM
    Be visible
    Be enabled
    Be stable
    Be able to receive the click

    */

test('Test1', async ({ page }) => {


    await page.goto('https://logicnextgen.com/projects/logiccart/upload/index.php?route=account/register&language=en-gb');

    // Locate Continue button
    const continueButton = page.getByRole('button', {name: 'Continue'});
    await continueButton.click();


});