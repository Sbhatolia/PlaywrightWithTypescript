import { test, expect, Locator } from '@playwright/test';

test('Single File Upload', async ({ page }) => {

    await page.goto("https://logicnextgen.com/projects/AutomationTestingPractice/upload-download.php");

    await page.locator('#uploadFile1').setInputFiles('uploads/sample1.png');
    await page.waitForTimeout(10000);

    await expect(page.locator('#uploadFile1')).toHaveValue(/sample1.png/);


})