import {Locator, test} from '@playwright/test'

test('radio button',async({page})=>{

await page.goto("https://logicnextgen.com/projects/AutomationTestingPractice/Radiobutton.php")
await page.waitForTimeout(2000);

const male: Locator = page.locator('#male');
await male.check();

await page.waitForTimeout(1000); 

const female: Locator = page.locator('#female');
await female.check();
await page.waitForTimeout(1000); 

const other: Locator = page.locator('#other');
await other.check();
await page.waitForTimeout(1000); 

const btech: Locator=page.locator('#btech');
await btech.check();
await page.waitForTimeout(1000); 

const bca : Locator=page.locator('#bca');
await bca.check();

await page.waitForTimeout(1000); 



});