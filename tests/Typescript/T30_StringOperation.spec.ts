import { test, expect } from '@playwright/test';

test('Test1', async ({ page }) => {

let str:string ="Hello, TypeScript!";

console.log(str.toUpperCase());

console.log(str.toLowerCase());

let text2: string = "Hello Keshav";
console.log("Before replacing----"+text2);
let result = text2.replace("Keshav", "Amit");
console.log("After replacing----"+result);

let text3: string = "Java,Python,TypeScript";
let result3 = text3.split(",");
console.log(result3);


});