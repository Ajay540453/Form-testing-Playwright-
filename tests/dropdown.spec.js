const { test, expect } = require('@playwright/test')

test("Select value from Dropdown", async function ({ page }) {
    await page.goto("https://freelance-learn-automation.vercel.app/signup")
    /*
        label
        value
        index
    */
    //  await page.locator("#state").selectOption({label:"Goa"});
    await page.waitForTimeout(2000);

    //  await page.locator("#state").selectOption({value:"Himachal Pradesh"});
    await page.waitForTimeout(3000);

    //  await page.locator("#state").selectOption({index:4});
    await page.waitForTimeout(3000);

    /*  const value = await page.locator("#state").textContent()

        console.log("All dropdown "+value);

        await expect(value.includes("Kerala")).toBeTruthy()
    */

    let state = await page.$("#state");
    let allElements = await state.$$("option");

    let ddstatus = false;

    // ✅ corrected for loop brackets and logic
    for (let i = 0; i < allElements.length; i++) {
        let elements = allElements[i];
        let value = await elements.textContent();

        if (value.includes("Rajasthan")) {
            ddstatus = true;
            break;
        }
    }

    await expect(ddstatus).toBeTruthy();
    await page.locator('#hobbies').selectOption({ label: 'Playing' });
    await page.locator('#hobbies').selectOption({ label: 'Swimming' });



    // ✅ second loop kept same as your code
    for (let i = 0; i < allElements.length; i++) {
        let elements = allElements[i];
        let value = await elements.textContent();

        console.log("value from dropdown for loop " + value);
    }

});
