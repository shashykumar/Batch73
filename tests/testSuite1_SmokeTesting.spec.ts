import { test } from "playwright/test";
import {General} from '../lib/General'

test.describe('smoke testing', () => {
    //Group of Test methods or Test cases
    test('TC001_Login_Logout', async ({page}) => {
        //Test Steps;
        let obj = new General(page);
        await obj.openapplicaion();
        await obj.login();
        await obj.logout();
    });

    test('TC002_Add_Employee_Smoke', async ({page}) => {
        //Test Steps;
        let addEmp = new General(page);
        await addEmp.openapplicaion();
        await addEmp.login();
        await addEmp.addNewEmployee();
        await addEmp.logout();    
    });
    
});