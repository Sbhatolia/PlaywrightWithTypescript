import {test, expect, Locator,Page} from '@playwright/test';

export class Register {

    private readonly page: Page;

    //step1: define veriable

    private readonly firstNameInput: Locator;

    private readonly secondNameInput: Locator;  

    private readonly email: Locator; 

     private readonly phoneNumber: Locator; 

     private readonly password: Locator; 


     private readonly subscribeYes; 

    private readonly continueButton; 

     
    //step2 : contructor

    constructor(page: Page) {
        this.page=page;
        this.firstNameInput = page.locator('#input-firstname');
        this.secondNameInput = page.locator('#input-lastname');
        this.email = page.locator('#input-email'); 
        this.phoneNumber = page.locator('#input-telephone'); 
        this.password = page.locator('#input-password');
        this.subscribeYes = page.locator('#newsletter-yes');  
        this.continueButton = page.locator('#k_kapoor_developer_button');

    }



    //step3: function

    async enterFirstName(fname: string) {
        await this.firstNameInput.fill(fname);
    }

    async enterLastName(lname: string) {
        await this.secondNameInput.fill(lname);
    }

     async enterEmailAddress(enterEmail: string) {
        await this.email.fill(enterEmail);
    }

    async enterPassword(pswd: string) {
        await this.password.fill(pswd);
    }


     async enterPHoneNumber(phoneNumber1: string) {
        await this.phoneNumber.fill(phoneNumber1);
    }

       async subscribeYes1() {
        await this.subscribeYes.click();
    }

        async continueButton1() {
        await this.continueButton.click();
    }


}




