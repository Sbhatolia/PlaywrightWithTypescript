import {test, expect, Locator} from '@playwright/test';

test('browser launch testcase',async({page})=>{

await page.goto("https://logicnextgen.com/projects/AutomationTestingPractice/buttons.php")
await page.waitForTimeout(1000);

//Simple Button Click
    const simpeclcik1 : Locator = await page.locator('#singleBtn');
    simpeclcik1.click();
await page.waitForTimeout(2000);


//double Button Click
    const doubleClick : Locator = await page.locator('#doubleBtn');
    doubleClick.dblclick();
  await page.waitForTimeout(3000);

//Right Button Click
    const rightButton : Locator = await page.locator('#rightBtn');
    rightButton.click({'button': 'right'});
  await page.waitForTimeout(3000);


});