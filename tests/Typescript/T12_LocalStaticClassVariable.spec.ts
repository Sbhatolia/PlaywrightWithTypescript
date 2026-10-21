import { test, expect } from '@playwright/test';
test('Test1', async ({ page }) => {


    class Person{

        name: String ="sandip bhatolia";
        static companyName: String ="IBM";

        hello1() {
            let age1: number = 25;
            console.log(age1);
            console.log(this.name); // if we want to use globle variable, to access class variable , we need to use this

}


       hello2() {
            let age2: number = 45;
            console.log(age2);

}


     static  hello3() {
    console.log("I am Hello 3")

}
    }

    let obj= new Person();
    obj.hello1(); // class's function
    obj.hello2();
    console.log(Person.companyName);// class's variable
    console.log(obj.name);
    Person.hello3();

})