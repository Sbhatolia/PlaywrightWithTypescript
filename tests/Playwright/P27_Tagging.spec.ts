import {test, expect, Locator} from '@playwright/test';


//Tagging --> Execute only the tests you need

test('Login' ,{tag:'@smoke'},async({page})=>{
console.log("I am Login")
 })

test('Dashboard',{tag:'@sanity'},async({page})=>{
console.log("I am Dashboard")  
})


test('profile picture change',{tag:'@sanity'},async({page})=>{
console.log("profile picture change")
})

test('Add Post',{tag:'@regression'},async({page})=>{
console.log(" Add Post")  
})

test('Delete',{tag:'@regression'},async({page})=>{
console.log("Delete Post")  
})

test('Logout',{tag:['@smoke','@sanity','@regression']},async({page})=>{
console.log("I am Logout")
})