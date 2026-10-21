
import {test} from '@playwright/test'

test.describe('Group1', async () => {

test('Test1', async ({ page }) => {
    console.log("This is test 1");
});

test('Test2', async ({ page }) => {
    console.log("This is test 2");
});

test('Test3', async ({ page }) => {
    console.log("This is test 3");
})
});


test.describe('Group2', async () => {

test('Test4', async ({ page }) => {
    console.log("This is test 4");
});

test('Test5', async ({ page }) => {
    console.log("This is test 5");
})
});