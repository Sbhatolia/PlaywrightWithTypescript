import { test, expect } from '@playwright/test';


const BASE_URL = "https://restful-booker.herokuapp.com";
test('test1', async ({ request }) => {

    const bookingiD = 2
    const response = await request.get(`${BASE_URL}/booking/${bookingiD}`);
    const responseBody = await response.json();
    console.log(responseBody)



    const responsestatus = response.status();
    console.log(responsestatus)
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe("OK")
    expect(responseBody).toHaveProperty("firstname");


    console.log(responseBody.bookingdates.checkout);
  
});
