import { test, expect } from '@playwright/test';

test('Test1', async ({ page }) => {


let fruits: string[] = ["Apple", "Banana", "Mango"];

for (let fruit of fruits) {
    console.log(fruit);
}


});