import { test, expect } from '@playwright/test';
test('Test1', async ({ page }) => {


    class Maths1{


        sum1(){

            console.log("I am sum1");


        }

        sum2(a : number){

            console.log("I am sum2");

        }

         sum3(a : number, b: number){

            console.log("I am sum2");

        }



    }

    let maths1= new Maths1();
    maths1.sum1();
 maths1.sum2(10);
 maths1.sum3(10,2);
})