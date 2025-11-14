const { test, expect } = require('@playwright/test');

test("Drop & Drag", async ({ page }) => {

  await page.goto("https://jqueryui.com/droppable/");

  // iframe locate karo
  const frame = page.frameLocator("iframe");

  // source & target
  const source = frame.locator("#draggable");
  const target = frame.locator("#droppable");

  // drag & drop
  await source.dragTo(target);

  await page.waitForTimeout(2000);
});
