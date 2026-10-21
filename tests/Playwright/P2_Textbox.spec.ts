import {test} from '@playwright/test';

test('test textbox',async({page})=>{

await page.goto("https://logicnextgen.com/projects/AutomationTestingPractice/textbox.php")

await page.waitForTimeout(10000);

await page.locator('#fullname')


});