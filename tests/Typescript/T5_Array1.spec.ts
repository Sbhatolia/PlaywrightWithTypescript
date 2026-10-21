import { test } from '@playwright/test';

test('Array Example 1', async ({ page }) => {



let name =['sandip', 'kaveri', 'Rajesh', 'Mahesh', 'Dinesh','deepak', 'diya', 'ritesh','Ritik'] 

console.log(name.length);


for(let i=0; i<name.length;i++){

console.log(name[i]);

}

});
