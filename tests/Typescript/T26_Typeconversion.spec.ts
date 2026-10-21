import { test, expect } from '@playwright/test';


test('Test1', async ({ page }) => {

let num: number = 100;
console.log(num);
console.log(typeof num);


let value: string = String(num);

console.log(value);
console.log(typeof value);

});