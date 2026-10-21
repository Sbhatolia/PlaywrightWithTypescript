import{Locator, test} from'@playwright/test'

test('loginPage textboxes', async ({page})=>{

page.goto("https://logicnextgen.com/projects/logiccart/upload/index.php?route=account/login&language=en-gb")

page.waitForTimeout(50000)

const email: Locator=page.locator('#input-email')
await email.fill("sbhatolia2009@gmail.com");

const passowrd: Locator=page.locator('#input-password')
await passowrd.fill("1234");

page.waitForTimeout(50000)

}


)

