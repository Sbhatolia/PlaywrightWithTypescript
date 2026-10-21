import { test, expect, Locator } from '@playwright/test';

test('KeyboardAction', async ({ page }) => {

    await page.goto("https://logicnextgen.com/projects/AutomationTestingPractice/register.php")

    const FirstName: Locator = page.locator('#firstName');

    await FirstName.focus();
    await page.keyboard.insertText("Kaveri");

    //how to select full text
    await page.keyboard.down('Meta');
    await page.keyboard.press('A');
    await page.keyboard.up('Meta');
    // how to copy text
    await page.keyboard.down('Meta');
    await page.keyboard.press('C');
    await page.keyboard.up('Meta');
    await page.keyboard.press('Tab');

    //How to paste copied text into box
    await page.keyboard.down('Meta');
    await page.keyboard.press('V');
    await page.keyboard.up('Meta');

    await page.waitForTimeout(3000);

    const Address: Locator = page.locator('#address');
    await Address.focus();
    await page.keyboard.insertText("Lucknow");

     //how to select full text
    await page.keyboard.down('Meta');
    await page.keyboard.press('A');
    await page.keyboard.up('Meta');
    // how to copy text
    await page.keyboard.down('Meta');
    await page.keyboard.press('C');
    await page.keyboard.up('Meta');
    await page.keyboard.press('Tab');

    //How to paste copied text into box
    await page.keyboard.down('Meta');
    await page.keyboard.press('V');
    await page.keyboard.up('Meta');

    await page.waitForTimeout(3000);



});