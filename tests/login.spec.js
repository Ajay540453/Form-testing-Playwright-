const { test, expect } = require("@playwright/test");

test.use({ viewport: { width: 1500, height: 1000 } });

test("Valid Login", async ({ page }) => {

  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

  console.log(await page.viewportSize().height);
  console.log(await page.viewportSize().width);

  await page.getByPlaceholder("Username").type("Admin", { delay: 200 });
  await page.locator("input[name='password']").type("admin123", { delay: 100 });
  await page.locator("//button[@type='submit']").click();

  await expect(page).toHaveURL(/dashboard/);

  await page.locator(".oxd-userdropdown-img").click();
  await page.getByRole("menuitem", { name: "Logout" }).click();

  await page.waitForURL(/login/);
  await expect(page).toHaveURL(/login/);
});
