import { test, expect } from '@playwright/test';

test('Test1', async ({ page }) => {


let today: Date = new Date();
console.log(today); 
console.log(today.getFullYear());
console.log(today.getMonth());

let date: Date = new Date();
console.log(date.toLocaleDateString());

});