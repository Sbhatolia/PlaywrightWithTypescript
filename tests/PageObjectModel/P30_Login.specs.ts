import {test} from '@playwright/test';

import { Login } from '../pages/LoginPage';

test('test textbox',async({page})=>{

await page.goto('https://logicnextgen.com/projects/logiccart/upload/index.php?route=account/register&language=en-gb');

await page.waitForTimeout(2000);

const lp = new Login(page);
lp.enterEmail("sbhatolia2009@gmail.com");
await page.waitForTimeout(2000);
lp.enterPassword("12sna");
await page.waitForTimeout(2000);
lp.clickOnLoginButton()
await page.waitForTimeout(2000);

    







});