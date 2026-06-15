import{test as base} from '@playwright/test'
import{loginPage} from '../pages/login.js'
import data from '../test-data/Login.json'


export let test =base.extend({
    Loginapp:async({page},use) => {
    const login = new loginPage(page);
    await login.launchapp(data.url)
    await login.login(data.email,data.Pass)
    await use(page);
    await login.logout(data.url);
  }
});