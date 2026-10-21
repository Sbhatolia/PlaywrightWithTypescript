import { test, expect } from '@playwright/test';
test('Test1', async ({ page }) => {

    class India {


        up(){

            console.log("I am UP function")
        }

         jharkhand(){

            console.log("I am Jharkhand function")
        }

         mp(){

            console.log("I am mp function")
        }

         delhi(){

            console.log("I am delhi function")
        }

    }

    let obj= new India;
    obj.delhi();
    obj.jharkhand();
    obj.mp();
    obj.up();

    })