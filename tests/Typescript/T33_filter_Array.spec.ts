import { test, expect } from '@playwright/test';

test('Test1', async ({ page }) => {


let numbers: number[] = [10, 15, 20, 25, 30];

let result = numbers.filter((num) => {
    return num > 20;
});

console.log(result);



});