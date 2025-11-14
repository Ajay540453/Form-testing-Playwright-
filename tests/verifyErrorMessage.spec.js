const {test,expect} = require('@playwright/test');
const { verify } = require('crypto');


test("verify Error Message",async function({page})
{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByPlaceholder("Username").type("Admin");
    await page.getByPlaceholder("Password").type("admindas")
    await page.locator("//button[normalize-space()='Login']").click()
    const errorMessage = await page.locator("//p[contains(@class,'alert-text')]").textContent()
    console.log("Error message is:",errorMessage.trim());
    expect(errorMessage.includes("Invalid")).toBeTruthy()



})
