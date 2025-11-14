const { test,expect } = require('@playwright/test')
const { parseArgs } = require('node:util')

test("verify Appplication tittle ",async({page})=>{
    
await page.goto("http://www.google.com")
await page.locator("textarea[name='q']").type("ajay gautam")
await page.waitForSelector("//li[@role='presentation']");
await page.keyboard.press("ArrowDown")
await page.keyboard.press("ArrowDown")
await page.keyboard.press("Enter")






})