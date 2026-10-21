import { test, expect } from '@playwright/test';
test('Test1', async ({ page }) => {


    class Maths1{


     

        sumOfTwoNumber(a : number, b: number){


            let c= a+b;

            console.log("sum of two number : " +c);

        }

         sumOfThreeNumber(a : number, b: number, c: number){

            let d= a+b+c;

            console.log("sum of three number : " +d);

        }



    }

    let obj= new Maths1();
    obj.sumOfTwoNumber(40,30);
    obj.sumOfThreeNumber(60,70,80);


     obj.sumOfTwoNumber(5,8);
    obj.sumOfThreeNumber(4,9,10);

})