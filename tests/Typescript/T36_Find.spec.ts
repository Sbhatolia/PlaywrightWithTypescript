import { test, expect } from '@playwright/test';

//find() — Find one element Used when you want to find the first matching element.

test('Test1', async ({ page }) => {

let numbers: number[] = [10, 20, 30, 40];

let result = numbers.find((num) => {
    return num > 20;
});

console.log(result);


});