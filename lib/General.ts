// To provide all re-usable methods/functions related to whole application
//User defined Methods

import {Global} from './Global'

export class General extends Global {
    async openapplicaion(){
        await this.page.goto(this.url);
        await this.page.waitForTimeout(3000);
        console.log("Application Opened Successfully");
    }

    async login(){
        await this.page.locator(this.username_txtBox).fill(this.username);
        await this.page.locator(this.password_txtBox).fill(this.password);
        await this.page.locator(this.login_btn).click();
        await this.page.waitForTimeout(3000);
        console.log("Login Successful");
    }

    async addNewEmployee(){
        const frame = this.page.frameLocator(this.emp_frame);
        await frame.locator(this.add_empButton).click();
        await this.page.waitForTimeout(3000);
        await frame.locator(this.firstName_txtBox).fill(this.emp_FirstName);
        await frame.locator(this.lastName_txtBox).fill(this.emp_LastName);
        await this.page.waitForTimeout(3000);
        await frame.locator(this.save_btn).click();
        console.log("Employee Added Successfully");
    }

    async editEmployee(){

    }

    async deleteEmployee(){

    }

    async logout(){
        await this.page.locator(this.logout_link).click();
        await this.page.waitForTimeout(3000);
        console.log("Logout Successful");
    }
}