//Actual Automation Test Steps;
import { test, expect } from '@playwright/test';
import {General} from '../lib/General'

test('@P2_TC001_Login_Logout', async ({page}) => {

    //Test Steps;
    let obj = new General(page);
    await obj.openapplicaion();
    await obj.login();
    await obj.logout();
});
