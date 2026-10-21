import{Locator, test} from'@playwright/test'

test('register textbox',async({page})=>{

await page.goto("https://logicnextgen.com/projects/AutomationTestingPractice/register.php");

await page.waitForTimeout(2000)

const firstName: Locator=page.locator('#firstName');
await firstName.fill("Sandip");


const lastName: Locator=page.locator('#lastName')
await lastName.fill("Bhatolia")

const username:Locator=page.locator('#username');
await username.fill("sbhatolia")

const email:Locator=page.locator('#email');
await email.fill("sbhatolia2009@gmai.com");

const address:Locator=page.locator('#address');
await address.fill("Sector70 Gurgaon")

const address2:Locator=page.locator('#address2');
await address2.fill("Haryana") 

const creditCardName:Locator=page.locator('#cc-name');
await creditCardName.fill("Sandip Bhatolia")

const zip:Locator=page.locator('#zip');
await zip.fill("122002")

const creditCardNumber:Locator=page.locator('#cc-number'); 
await creditCardNumber.fill("123456789012")

const creditCardExpiration:Locator=page.locator('#cc-expiration'); 
await creditCardExpiration.fill("34/02")

const creditCardcvv:Locator=page.locator('#cc-cvv'); 
await creditCardcvv.fill("231")


await page.waitForTimeout(10000)

})