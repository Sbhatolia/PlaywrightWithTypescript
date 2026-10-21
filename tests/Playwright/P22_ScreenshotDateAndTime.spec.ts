import {test} from '@playwright/test'

test('ScreenShots',async({page})=>{


await page.goto("https://logicnextgen.com/projects/logiccart/upload/");
    //await page.screenshot({path:'screenshots/homepage1.png'});
 

   const timestamp = Date.now();
   const timestamp1 = timestamp; 
const date = new Date(timestamp1);

console.log(date);
console.log(date.toLocaleString());
    await page.screenshot({ path: 'screenshots/'+'homepage1'+timestamp1+'.png' });

})