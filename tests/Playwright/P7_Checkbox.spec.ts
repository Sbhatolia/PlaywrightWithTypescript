import {Locator, test} from '@playwright/test';

test('test textbox',async({page})=>{

await page.goto("https://logicnextgen.com/projects/AutomationTestingPractice/checkbox.php")

await page.waitForTimeout(1000);

const mumbai: Locator = page.locator('#mumbai');
await mumbai.check();
await page.waitForTimeout(1000);

const delhi: Locator = page.locator('#delhi');
await delhi.check();
await page.waitForTimeout(1000);

const monday: Locator=page.locator('#monday')
monday.check();
await page.waitForTimeout(1000);

const tuesday: Locator=page.locator('#tuesday')
tuesday.check();
await page.waitForTimeout(1000);

const wednesday: Locator=page.locator('#wednesday')
wednesday.check();
await page.waitForTimeout(1000);

const thursday: Locator=page.locator('#thursday')
thursday.check();
await page.waitForTimeout(1000);

const friday: Locator=page.locator('#friday')
friday.check();
await page.waitForTimeout(1000);


});