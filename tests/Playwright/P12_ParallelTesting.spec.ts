import {test, expect, Locator} from '@playwright/test';
// test.describe.configure({mode:'serial'}) if fullyParallel : True

test.describe.configure({mode:'parallel'})


test('Login',async({page})=>{
console.log("I am Login")
 })

test('Dashboard',async({page})=>{
console.log("I am Dashboard")  
})


test('profile picture change',async({page})=>{
console.log("profile picture change")
})

test('comment',async({page})=>{
console.log("I am comment")  
})


test('Logout',async({page})=>{
console.log("I am Logout")
})