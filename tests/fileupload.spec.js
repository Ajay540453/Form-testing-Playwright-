const {test,expect}=require('@playwright/test')
test("verify file upload",async ({page})=>{

await page.goto("https://the-internet.herokuapp.com/upload")

await page.locator('#file-upload').setInputFiles('./mobile.png');

await page.waitForTimeout(8000)

expect (await page.locator("//h3")).toHaveText("File Uploaded!")




   
})