import {test} from '../../fixtures/Customfixture.js'
import data from '../../test-data/Login.json'

test.describe('Check login credentails with valid and invalid',async(signinapp)=>{
    test.slow();
test('Valid cedentails',async ({signinapp}) => {

});
test('invalid credentials',async({signinapp})=>{
    await signinapp.logout(data.url);
    await signinapp.invalidlogin(data.invalidemail,data.invalidpass);
    await signinapp.login(data.email,data.Pass);
});
test.fail('invalid_login',async({signinapp})=>{
   // await signinapp.logout(data.url);
    await signinapp.invalidlogin(data.invalidemail,data.invalidpass);
    await signinapp.login(data.email,data.Pass);
});
});