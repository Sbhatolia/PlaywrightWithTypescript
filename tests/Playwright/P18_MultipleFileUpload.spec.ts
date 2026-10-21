import { test, expect, Locator } from '@playwright/test';

test('multiple File Upload', async ({ page }) => {

    await page.goto("https://logicnextgen.com/projects/AutomationTestingPractice/upload-download.php");

await page.locator('#uploadMultipleFile1').setInputFiles(['uploads/sample1.png', 'uploads/sample2.png']);
await page.waitForTimeout(10000);

  const fileCount = await page.locator('#uploadMultipleFile1').evaluate((input: any) => input.files.length);
  console.log(fileCount);
  expect(fileCount).toBe(2);
  console.log('Multiple files uploaded successfully');
  await page.waitForTimeout(10000);



})