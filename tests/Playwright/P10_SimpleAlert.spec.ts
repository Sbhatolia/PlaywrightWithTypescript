import {test, expect, Locator} from '@playwright/test';

test('simple Alert',async({page})=>{

await page.goto("https://logicnextgen.com/projects/AutomationTestingPractice/alerts.php")
await page.waitForTimeout(3000);

page.on('dialog',async (dialog) => {
  console.log("Dialog Text:", dialog.message());
  await page.waitForTimeout(5000);
  await dialog.accept();
 });

const simpleAlert : Locator=page.locator('#SimpleAlerts1');
 await   simpleAlert.click();
await page.waitForTimeout(3000);

});
