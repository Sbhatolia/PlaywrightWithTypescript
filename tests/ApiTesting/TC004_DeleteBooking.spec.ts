import { test, expect } from '@playwright/test';


const BASE_URL = "https://restful-booker.herokuapp.com";
test("Delete Booking", async ({ request }) => {

   const BASE_URL = "https://restful-booker.herokuapp.com";
	
	 const bookingId = 2


    //2. Create token  - this is request for Put/patch/delete request

    const tokenData = {
        "username": "admin",
        "password": "password123"
    };

    const tokenResponse = await request.post(`${BASE_URL}/auth`, { data: tokenData, });
    const tokenResponsebody = await tokenResponse.json()
    const token = tokenResponsebody.token
    console.log("Token generated:", token);


    //delete booking
    const deleteResponse = await request.delete(`${BASE_URL}/booking/${bookingId}`, {
        headers: {
            "Content-Type": "application/json",
            "Cookie": `token=${token}`,
        }
    });

    expect(deleteResponse.status()).toBe(201);
    console.log("Booking detailes are Deleted...");


})
