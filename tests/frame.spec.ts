import test from "@playwright/test";

test('validating frame', async ({page})=>{
    await page.goto('https://jqueryui.com/tabs/');
    await page.waitForTimeout(3000);
    const frame= page.frameLocator('.demo-frame');
    await frame.locator('a#ui-id-2').click();
    const frametext=frame.locator('#tabs-2').innerText();
    console.log(frametext);
    await frame.locator('a#ui-id-3').click();
    const frametext2= await frame.locator('#tabs-3').innerText();
    console.log(frametext2);
    
})