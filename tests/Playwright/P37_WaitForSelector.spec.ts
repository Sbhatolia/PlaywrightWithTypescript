import {test, expect} from '@playwright/test';

test('browser launch testcase',async({page})=>{

await page.goto(
        'https://logicnextgen.com/projects/logiccart/upload/index.php?route=account/register&language=en-gb'
    );


    await page.waitForSelector('#input-firstname', {
        state: 'visible',
        timeout: 10000
    });

    // Enter First Name
    await page.locator('#input-firstname').fill('Keshav');



});