import {test, expect} from '@playwright/test';

test('browser launch testcase',async({page})=>{

await page.goto("https://logicnextgen.com/projects/AutomationTestingPractice/")

await page.waitForTimeout(10000);


});





