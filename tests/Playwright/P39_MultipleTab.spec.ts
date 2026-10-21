import { test, expect, Locator } from '@playwright/test';

test('Test1', async ({ page,context}) => {


  await page.goto('https://logicnextgen.com/projects/AutomationTestingPractice/tabs-windows.php');

  const newTabPromise = context.waitForEvent('page');

  
  await page.getByRole('button', { name: 'New Tab' }).click();

  const newTab = await newTabPromise;
  await newTab.waitForLoadState();

  console.log('New tab URL:', newTab.url());


  const heading = await newTab.locator('h1').innerText();
  console.log('New Tab Text:', heading);
  

  await expect(newTab.locator('h1')).toHaveText('I am New Tab');

  await page.bringToFront();

});