import {test} from '@playwright/test'

test.beforeAll('Common test Before All', async () => {
    console.log("This is Common test Before All");
});

test.afterAll('Common test After All', async () => {
    console.log("This is Common test After All");
});

test.beforeEach('Common test Before Each', async () => {
    console.log("This is Common test Before Each");
});

test.afterEach('Common test After Each', async () => {
    console.log("This is Common test After Each");
});

test('Test1', async ({ page }) => {
    console.log("This is test 1");
});

test('Test2', async ({ page }) => {
    console.log("This is test 2");
});




