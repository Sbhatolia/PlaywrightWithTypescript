import {test, expect} from '@playwright/test';

test('browser launch testcase',async({page})=>{

await page.goto("https://demowebshop.tricentis.com/")

await page.waitForTimeout(2000);
await page.locator('#small-searchterms').fill("laptop");
await page.waitForTimeout(2000);
await page.locator("input[value='Search']").click();
await page.waitForTimeout(2000);

await expect.soft(page.locator('h2 a').nth(0)).toContainText("LAPTOP", { ignoreCase: true });

console.log("Hello")



});