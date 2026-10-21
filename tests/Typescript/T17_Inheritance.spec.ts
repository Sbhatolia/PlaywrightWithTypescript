import { test, expect } from '@playwright/test';
test('Test1', async ({ page }) => {


  class Amit{

  Delhi() {
            console.log("Delhi House");
        }
}

class Sumit extends Amit{

  Noida() {
            console.log("Noida House");
        }

    }

    let obj = new Sumit();
    obj.Noida();
    obj.Delhi();

})