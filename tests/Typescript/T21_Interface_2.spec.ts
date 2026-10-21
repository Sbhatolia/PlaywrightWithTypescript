import { test, expect } from '@playwright/test';
test('Test1', async ({ page }) => {



   // interface is incomplete


    interface RBI {
        accountOpen(): void;
        loan(): void;
        kyc(): void;
        fD(): void;
    }


     interface UsBank {
        childloan(): void;

    }

   

    class ICICI implements RBI, UsBank {
        accountOpen() {
            console.log("open account ");
        }

         loan() {
            console.log("take loan");
        }

        kyc(): void {
             console.log("Do  kyc");
        }

        fD(): void {
               console.log("10 % interate rate ");

        }

        childloan(): void {
            
        }
    }



    class SBI implements RBI, UsBank {
        accountOpen() {
            console.log("open account ");
        }

         loan() {
            console.log("take loan");
        }

        kyc(): void {
             console.log("Do  kyc");
        }
      
        fD(): void {
              console.log("7 % interest rate ");

        }

        childloan(): void {
            
        }
    }



})