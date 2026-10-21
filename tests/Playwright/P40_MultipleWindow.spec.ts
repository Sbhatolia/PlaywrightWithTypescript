import { test, expect } from '@playwright/test';

test('Handle New Window', async ({ page, context }) => {
  await page.goto(
    'https://logicnextgen.com/projects/AutomationTestingPractice/tabs-windows.php'
  );


  const newWindowPromise = context.waitForEvent('page');

  await page.getByRole('button', { name: 'New Window' }).click();


  const newWindow = await newWindowPromise;

  await newWindow.waitForLoadState('domcontentloaded');

  console.log('New window URL:', newWindow.url());
  

  const heading = await newWindow.locator('h1').innerText();
  console.log('New Window Text:', heading);

 
});