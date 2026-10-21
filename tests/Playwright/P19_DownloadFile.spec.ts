import { test, expect, Locator } from '@playwright/test';

test('Download File Upload', async ({ page }) => {

    await page.goto("https://logicnextgen.com/projects/AutomationTestingPractice/upload-download.php");

    const downloadPromise = page.waitForEvent('download');

    const download1:Locator=page.locator('#downloadButton');
    download1.click();

    const download = await downloadPromise;
    await download.saveAs('downloads/sample1.jpg');
    
    await page.waitForTimeout(10000)
    console.log("Downlaod Successfully");



})