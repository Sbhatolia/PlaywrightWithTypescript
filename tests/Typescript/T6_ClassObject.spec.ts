import { test, expect } from '@playwright/test';
test('Test1', async ({ page }) => {

    class Car {


        start(){

            console.log("I am Start function")
        }

         stop(){

            console.log("I am Stop function")
        }

    }

    let obj= new Car();
    obj.start();
    obj.stop();


})