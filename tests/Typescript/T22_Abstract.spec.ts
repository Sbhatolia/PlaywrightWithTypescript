import { test, expect } from '@playwright/test';
test('Test1', async ({ page }) => {


    abstract class Animal {
        abstract sound(): void;

        sleep() {
            console.log("Animal is sleeping");
        }

        
    }

    class Dog extends Animal {

        sound(): void {
            console.log("Dog barks");
        }
    }

    const d = new Dog();

    d.sound();
    d.sleep();

    

})