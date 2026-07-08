// To provide test data & Objects related to whole application
import {Page} from '@playwright/test';

export class Global {
    //Constructor is created 
    constructor(public page:Page) {
        this.page = page;
    }

    /************ Test Data ***********/
    public url:string = "https://ctcorphyd.com/SureshIT/login.php";
    public username:string = "sureshit";
    public password:string = "sureshit";
    public emp_FirstName:string = "Shashi";
    public emp_LastName:string = "Ekbote";

    /************ Objects/Elements **************/
    public username_txtBox:string   = "//input[@name='txtUserName']";
    public password_txtBox:string   = "//input[@name='txtPassword']";
    public login_btn:string         = "//input[@name='Submit']";
    public logout_link:string       = "//a[text()='Logout']";
    public emp_frame:string         = "//iframe[@name='rightMenu']";
    public add_empButton            = "//input[@value='Add']";
    public firstName_txtBox:string  = "//input[@name='txtEmpFirstName']";
    public lastName_txtBox:string   = "//input[@name='txtEmpLastName']";
    public save_btn:string          = "//input[@id='btnEdit']";
}

