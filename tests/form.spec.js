const {test,expect} = require('@playwright/test');

test('form fill',async ({page})=> {

await page.goto("https://www.lambdatest.com/selenium-playground/input-form-demo");

await page.locator('#name').fill('Ajay');
await page.locator("#inputEmail4").fill('ajaygautambundi@gmail.com');
await page.getByPlaceholder("Password").fill("MySecret@123");
await page.getByPlaceholder("company").fill("Think bridge");
await page.getByPlaceholder("website").fill("https://example.com");
await page.locator("select[name='country']").selectOption("IN");

await page.getByPlaceholder("City").fill("Pune");
await page.getByPlaceholder("Address 1").fill("Loni Kalbhor");
await page.getByPlaceholder("Address 2").fill("Near vishwaraj Hospital ");
await page.getByPlaceholder("State").fill("Maharashtra");

await page.getByPlaceholder("Zip code").fill("412201");

await page.getByRole("button", { name: "Submit" }).click();











}


);