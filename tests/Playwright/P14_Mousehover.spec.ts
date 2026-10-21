import {test, expect, Locator} from '@playwright/test';

test('Hover button',async({page})=>{

await page.goto("https://logicnextgen.com/projects/AutomationTestingPractice/mousehover.php")
await page.waitForTimeout(1000);

const mousehove1: Locator=page.locator('#MouserHover1');
mousehove1.hover();
await page.waitForTimeout(1000);


})
