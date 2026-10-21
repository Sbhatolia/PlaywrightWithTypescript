import { test, expect } from '@playwright/test';
test('Test1', async ({ page }) => {

    class Maths1
    {
        sum(a:number, b: number) {

            let c = a+b;
            //console.log(c);

            return c;
     
        }

    }

    let obj = new Maths1();
    console.log(obj.sum(10,20));





});