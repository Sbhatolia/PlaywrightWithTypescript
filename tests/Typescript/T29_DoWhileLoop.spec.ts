import { test, expect } from '@playwright/test';

test('Test1', async ({ page }) => {


    let i: number = 1;

    do {
        console.log(i);
        i++;
    } while (i <= 5);

});