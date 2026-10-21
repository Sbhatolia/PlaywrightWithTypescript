import { test, expect, Locator } from '@playwright/test';

test('Test1', async ({ page }) => {


    await page.goto('https://logicnextgen.com/projects/logiccart/upload/index.php?route=account/register&language=en-gb');

    const registerAccount = page.getByText('Register Account');
    await expect(registerAccount).toBeVisible();


});