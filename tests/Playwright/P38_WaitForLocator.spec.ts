import { test, expect, Locator } from '@playwright/test';

test('Test1', async ({ page }) => {



     await page.goto(
        'https://logicnextgen.com/projects/logiccart/upload/index.php?route=account/register&language=en-gb'
    );


    const emailField = page.locator('#input-email');

    await emailField.waitFor({
        state: 'visible',
        timeout: 10000
    });

    await emailField.fill('kapoor@gmail.com');



});