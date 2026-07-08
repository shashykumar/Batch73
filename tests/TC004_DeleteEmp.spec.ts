import {test, expect} from '@playwright/test';
import {General} from '../lib/General'

test('TC004_DeleteEmp', async ({page}) => {
    let deleteEmp = new General(page);
    await deleteEmp.openapplicaion();
    await deleteEmp.login();
    await deleteEmp.deleteEmployee();
    await deleteEmp.logout();
});