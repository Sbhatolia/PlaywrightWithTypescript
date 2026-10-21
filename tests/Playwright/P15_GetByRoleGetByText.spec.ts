import {test, expect, Locator} from '@playwright/test';

test('Locator getByRole getByText',async({page})=>{

await page.goto("https://logicnextgen.com/projects/AutomationTestingPractice/links.php")
await page.waitForTimeout(1000);

//Get by Role
const link: Locator=page.getByRole('link',{name:'Link Logic Cart Project'});
link.click();
await page.waitForTimeout(1000);
//Get by text

await page.goto("https://logicnextgen.com/projects/AutomationTestingPractice/links.php")
await page.waitForTimeout(1000);
const link1: Locator=page.getByText('Open New Tab');
link1.click();
await page.waitForTimeout(1000);

})
