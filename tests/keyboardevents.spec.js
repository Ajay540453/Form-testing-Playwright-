const {test,expect} = require('@playwright/test')
test("Keyboard Eveents in Playwright",async ({page})=>{

await page.goto("https://www.google.com/");
await page.locator("input[name='q']").type("ajay gautam");
await page.keyboard.press("Enter");


})