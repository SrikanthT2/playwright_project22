import test, { expect } from "@playwright/test";

test('drag and drop ', async ({page})=>{
    await page.goto('https://jqueryui.com/droppable/');
    await page.waitForTimeout(3000);
    const frame= await page.frameLocator('.demo-frame')
    const source= await frame.locator('#draggable');
    const target= await frame.locator('#droppable')
    await source.dragTo(target);
    await expect (frame.getByText('Dropped!').last()).toHaveText('Dropped!')
})