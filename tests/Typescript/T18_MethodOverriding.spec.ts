import { test, expect } from '@playwright/test';
test('Test1', async ({ page }) => {


  class Amit{

  Delhi() {
            console.log("Delhi House --->From Amit class");
        }
}

class Sumit extends Amit{

  Noida() {
            console.log("Noida House --->From Sumit class");
        }

         Delhi() {
            super.Delhi();
            console.log("Delhi House --->From Sumit class");
        }

    }

    let obj = new Sumit();
    obj.Noida();
    obj.Delhi();

})