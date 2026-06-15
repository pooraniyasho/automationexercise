import { expect } from "playwright/test";


export class loginPage{
    constructor(page){
        this.page=page;
        this.loginbutton =page.locator('//a[@href="/login"]');
        this.loginform=page.locator('//div[@class="login-form"]/h2');
        this.email =page.locator('//div[@class="login-form"]/descendant::input[@name="email"]');
        this.password=page.locator('//div[@class="login-form"]/descendant::input[@name="password"]');
        this.loginbutton= page.getByRole('button',{name:"Login"});
        this.username=page.locator('//b[text()="Poorani"]');
        this.logoutbutton =  page.locator('//a[text()=" Logout"]')
    }
    async launchapp(homeurl){
        await this.page.goto(homeurl);

    }
    async login(email,pass){
         await expect(this.loginform).toContainText("Login to your account");
         await this.email.fill(email);
         await expect(this.email).toHaveValue(email) //poorani.yasho@gmaail.com
         await this.password.fill(pass);//Poorani@123
         await expect(this.password).toHaveValue(pass);
         await this.loginbutton.click();
         await expect(this.username).toBeVisible();
         
    }
    async invalidlogin(email,pass){
         await expect(this.loginform).toContainText("Login to your account");
         await this.email.fill(email);
         await expect(this.email).toHaveValue(email) //poorani.yasho@gmaail.com
         await this.password.fill(pass);//Poorani@123
         await expect(this.password).toHaveValue(pass);
         await this.loginbutton.click();
    }

    async logout(homeurl){
        await this.logoutbutton.click();
         await expect(this.page).toHaveURL(homeurl);
    }
}
    