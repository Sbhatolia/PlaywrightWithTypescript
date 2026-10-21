import { test, expect } from '@playwright/test';

test('Test1', async ({ page }) => {


 

 try {
        let result = 10 / 0;
        console.log(result);
    }
    catch (error) {
        console.log("Something went wrong");
    }
    finally {
        console.log("Execution completed");
    }


});