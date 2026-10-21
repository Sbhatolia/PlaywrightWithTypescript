import { test, expect, Locator } from '@playwright/test';

test('Test1', async ({ page }) => {


    await page.goto('https://logicnextgen.com/projects/logiccart/upload/index.php?route=account/register&language=en-gb');
    const continueButton = page.locator('#k_kapoor_developer_button');
    await expect(continueButton).toBeVisible();

    const firstname =page.locator('#input-firstname');
    await expect(firstname).toBeVisible();

     const email =page.locator('#input-email');
    await expect(email).toBeVisible();
});