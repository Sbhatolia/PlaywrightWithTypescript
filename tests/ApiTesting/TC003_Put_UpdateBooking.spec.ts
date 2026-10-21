import { test, expect } from '@playwright/test';




test('test1', async ({ request }) => {

const BASE_URL = "https://restful-booker.herokuapp.com";


const tokenData = {
        "username": "admin",
        "password": "password123"
    };

const requestPayload = {
        firstname: "Sandeep",
        lastname: "Bhatolia",
        totalprice: 6600,
        depositpaid: true,
        bookingdates: {
            checkin: "2026-08-01",
            checkout: "2026-08-05",
        },
        additionalneeds: "Breakfast"
    };

    const updateData = {
        firstname: "Keshav",
        lastname: "Kapoor",
        totalprice: 1000,
        depositpaid: true,
        bookingdates: {
            checkin: "2026-08-01",
            checkout: "2026-08-05",
        },
        additionalneeds: "Breakfast"
    };

    const response = await request.post(`${BASE_URL}/booking`, { data: requestPayload });
    const responseBody = await response.json();
    console.log(responseBody)
    const bookingId = responseBody.bookingid
    console.log("Booking created with ID:", bookingId);


    const tokenResponse = await request.post(`${BASE_URL}/auth`, { data: tokenData, });
    const tokenResponsebody = await tokenResponse.json();

    const token = tokenResponsebody.token
    console.log("Token generated:", token);

    const updateResponse = await request.put(`${BASE_URL}/booking/${bookingId}`, {
        headers: {
            "Content-Type": "application/json",
            "Cookie": `token=${token}`,
        },
        data: updateData,
    });

    const bookingiD = bookingId;
    const response1 = await request.get(`${BASE_URL}/booking/${bookingiD}`)
    const responseBody1 = await response1.json()
    console.log(responseBody1)

    

  
});
