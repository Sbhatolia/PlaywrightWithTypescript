import { test, expect } from '@playwright/test';
import * as hello1 from './T23_Module1.spec';

test('Test1', async ({ page }) => {

console.log("Sandip Bhatolia");
console.log(hello1.appname);

console.log(hello1.name1);

console.log(hello1.name2);
})