const {test,expect}= require('@playwright/test');


test ("Valid Login",async function ({page}) {
    await page.goto("http://freelance-learn-automation.vercel.app/login");

    await page.getByPlaceholder("Enter Email").fill("admin@email.com");
    await page.waitForTimeout(2000);
    await page.getByPlaceholder("Password").fill("admin@123");
    await page.getByRole("button",{name:"sign in"}).click();
    await page.waitForTimeout(2000);
    await page.locator("//span[text()='Manage']").hover();
    await page.locator("//a[normalize-space()='Manage Courses']").click();

    await expect(page).toHaveURL(/Manage-courses/);
})
