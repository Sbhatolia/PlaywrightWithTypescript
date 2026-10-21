import {test} from '@playwright/test'

test('ScreenShots',async({page})=>{

    await page.goto("https://logicnextgen.com/projects/AutomationTestingPractice/textbox.php")

    await page.waitForTimeout(2000);
    await page.locator('#fullname').fill('Keshav Kapoor');
    await page.waitForTimeout(2000);
    await page.locator('#email').fill('Keshav@test.com');
    await page.waitForTimeout(2000);
    await page.locator('#address').fill('Noida');
    await page.waitForTimeout(2000);
    await page.locator('#password').fill('12345678');
    await page.waitForTimeout(2000);

})