import {test, expect} from '@playwright/test';

test('browser launch testcase',async({page})=>{

   await page.goto('https://logicnextgen.com/projects/logiccart/upload/index.php?route=account/register&language=en-gb');

    const firstName = page.locator('#input-firstname');

    await firstName.fill('Keshav');



});