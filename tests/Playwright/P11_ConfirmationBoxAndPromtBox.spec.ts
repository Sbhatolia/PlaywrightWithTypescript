import {test, expect, Locator} from '@playwright/test';

test('Confirm box',async({page})=>{
console.log("I am Confirmation Box")
await page.goto("https://logicnextgen.com/projects/AutomationTestingPractice/alerts.php")
await page.waitForTimeout(3000);

page.on('dialog',async (dialog) => {
  console.log("Dialog Text:", dialog.message());
  await page.waitForTimeout(5000);
 
  await dialog.dismiss();
  await expect(page.locator("#demo2")).toHaveText("You pressed Cancel!");

  //  await dialog.accept();
  //  await expect(page.locator("#demo2")).toHaveText("You pressed ok!");


 });

const ConfirmationBox : Locator=page.locator('#ConfirmBox1');
 await   ConfirmationBox.click();
await page.waitForTimeout(3000);

});


test.only('promtbox',async({page})=>{
console.log("I am Prompt Box")
await page.goto("https://logicnextgen.com/projects/AutomationTestingPractice/alerts.php")
await page.waitForTimeout(3000);  


page.on('dialog',async (dialog) => {
  console.log("Dialog Text:", dialog.message());
  await page.waitForTimeout(3000);
  await dialog.accept('sandip');
  await page.waitForTimeout(3000);
  await expect(page.locator("#demo3")).toHaveText("Hello sandip! How are you today?");
  

// await dialog.dismiss();
// await page.waitForTimeout(3000);
// await expect(page.locator("#demo3")).toHaveText("User cancelled the prompt.");

});



await page.locator("#PromptBox1").click();
  await page.waitForTimeout(3000);

})
