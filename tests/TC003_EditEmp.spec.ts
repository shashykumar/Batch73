import {test, expect} from '@playwright/test';
import {General} from '../lib/General'

test('TC003_EditEmp', async ({page}) => {
    let editEmp = new General(page);
    await editEmp.openapplicaion();
    await editEmp.login();
    await editEmp.editEmployee();
    await editEmp.logout();
});