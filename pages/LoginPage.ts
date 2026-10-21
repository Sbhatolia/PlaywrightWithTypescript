import {test, expect, Locator,Page} from '@playwright/test';

export class Login {

    private readonly page: Page;

    //step1: define veriable

    private readonly email: Locator;

    private readonly password: Locator;  

      private readonly loginButton;  

     
    //step2 : contructor

    constructor(page: Page) {
        this.page=page;
        this.email = page.locator('#input-email');
        this.password = page.locator('#input-password');  

          this.loginButton = page.locator('#login_button_kapoor1'); 

    }



    //step3: function

    async enterEmail(email: string) {
        await this.email.fill(email);
    }

    async enterPassword(pswd: string) {
        await this.password.fill(pswd);
    }

    async clickOnLoginButton() {
        await this.loginButton.click();
    }




}




