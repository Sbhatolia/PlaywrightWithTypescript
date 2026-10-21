import { test, expect } from '@playwright/test';

test('Test1', async ({ page }) => {


   let numbers: number[] = [1, 2, 3, 4];


let result = numbers.map((num) => 
{
    return num * 5;
});

console.log(result);



});