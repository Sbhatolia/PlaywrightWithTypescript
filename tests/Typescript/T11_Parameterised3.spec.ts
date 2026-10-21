import { test, expect } from '@playwright/test';
test('Test1', async ({ page }) => {

    class Maths1 {

        sumOfTwoNumbers() {

	let a =10;
	let b =20;
        let c = a+b;

        console.log("sum of two numbers :" + c);
        }

        sumOfThereNumbers() {

	let a =50;
	let b =50;
	let c=20;

        let d= a+b+c;
        console.log("sum of three numbers :" + d);
        }

    }

    let obj = new Maths1()

    obj.sumOfTwoNumbers();
    obj.sumOfThereNumbers();


});