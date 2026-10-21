import {test} from '@playwright/test';

import { Register } from '../pages/registerPage';

test('test textbox',async({page})=>{

await page.goto('https://logicnextgen.com/projects/logiccart/upload/index.php?route=account/register&language=en-gb');

await page.waitForTimeout(2000);

const rp = new Register(page);
rp.enterFirstName('Keshav');
 await page.waitForTimeout(2000);
  rp.enterLastName('Kapoor');
   await page.waitForTimeout(2000);
   rp.enterEmailAddress("sbhatolia2009@gmail.com")
    await page.waitForTimeout(2000);
    rp.enterPHoneNumber("9113779710");
    await page.waitForTimeout(2000);
    rp.enterPassword("12hgaj");
    await page.waitForTimeout(2000);
    rp.subscribeYes1();
    await page.waitForTimeout(2000);
    rp.continueButton1();

    







});