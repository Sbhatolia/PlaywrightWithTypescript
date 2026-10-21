import { test, expect } from '@playwright/test';

test('Test1', async ({ page }) => {
    

//Closure means that when an inner function remembers and can access the variables of its outer function, even after the outer function has finished executing.

function counter() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

let myCounter = counter();

myCounter();
myCounter();
myCounter();

});