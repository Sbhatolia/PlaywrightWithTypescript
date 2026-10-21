import {Locator, test} from '@playwright/test';

test('test textbox',async({page})=>{

await page.goto("https://logicnextgen.com/projects/AutomationTestingPractice/dropdown.php")
await page.waitForTimeout(1000);

await page.locator('#state').selectOption('Rajasthan');
await page.waitForTimeout(1000)

await page.locator('#state').selectOption('Haryana');
await page.waitForTimeout(1000);

page.locator('#state').selectOption('Rajasthan');
await page.waitForTimeout(1000);

page.locator('#city').selectOption('Lucknow');
await page.waitForTimeout(1000)





});