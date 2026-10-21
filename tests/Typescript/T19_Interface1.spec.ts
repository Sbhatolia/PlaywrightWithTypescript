import { test, expect } from '@playwright/test';
test('Test1', async ({ page }) => {



   // interface is incomplete


    interface Father {
        earn(): void;
    }

      interface Mother {
        cooking(): void;
    }

    class Child implements Father,Mother {
        earn() {
            console.log("Earn money");
        }

         cooking() {
            console.log("Cooking");
        }

   
    }

})