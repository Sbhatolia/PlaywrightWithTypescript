import { test, expect } from '@playwright/test';




test('test1', async ({ request }) => {

const BASE_URL = "https://restful-booker.herokuapp.com";

const requestPayload = {
    firstname: "Sandip",
    lastname: "Bhatolia",
    totalprice: 1000,
    depositpaid: true,
    bookingdates: {
      checkin: "2026-08-01",
      checkout: "2026-08-05", 
    },
    additionalneeds: "Breakfast"
  };


    const response=await request.post(`${BASE_URL}/booking`,{data:requestPayload})
    const responseBody = await response.json();
    console.log(responseBody)
    const responsestatus = response.status();
    console.log(responsestatus)

  
});
