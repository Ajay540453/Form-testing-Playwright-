const {test, expect} =require('@playwright/test')

test("Verify Application Title",async ({page})=>{

await page.goto("http://google.com")

const title=await  page.title()

console.log("title is "+title);

await expect(page).toHaveTitle(/yahoo/)

})