//Actual Automation Test Steps;
import { test, expect } from '@playwright/test';
import {General} from '../lib/General'

test('@P1_TC002_Add_Employee', async ({page}) => {

    //Test Steps;
    let addEmp = new General(page);
    await addEmp.openapplicaion();
    await addEmp.login();
    await addEmp.addNewEmployee();
    await addEmp.logout();    
});