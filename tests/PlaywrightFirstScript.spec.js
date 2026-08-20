const{test,expect}=require('@playwright/test');
test('has title',async({page})=>{

    await page.goto('https://www.testmuai.com/selenium-playground/simple-form-demo/');
    await page.waitForTimeout(5000);
    await page.getByPlaceholder('Please enter your Message').fill('Entered the value in place holder');
    await page.getByPlaceholder('Please enter first value').fill('10');
    await page.getByPlaceholder('Please enter second value').fill('20');
    await page.getByRole('button', { name: 'Get Sum' }).click();
    await page.waitForTimeout(5000);
    //This below line for Assertion
    await expect(page.locator('#addmessage')).toHaveText('30');
});