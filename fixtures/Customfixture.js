
import {test as base} from '../fixtures/loginfixture.js'
import{loginPage} from '../pages/login.js'

export let test = base.extend({
    signinapp:async ({Loginapp},use) => {
        let signin = new loginPage(Loginapp);
        await use(signin); 
    }
})

