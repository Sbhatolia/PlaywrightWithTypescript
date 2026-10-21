import {Locator, test, expect} from '@playwright/test';

test('test textbox',async({page})=>{

await page.goto("https://logicnextgen.com/projects/logiccart/upload/")
await page.waitForTimeout(1000)

let websiteURL = await page.url();
console.log(websiteURL);
await expect(page).toHaveURL("https://logicnextgen.com/projects/logiccart/upload/");
await page.waitForTimeout(1000)


let websiteTitle = await page.title();
console.log(websiteTitle);
await expect(page).toHaveTitle("Logic NextGen | Your Store");

});