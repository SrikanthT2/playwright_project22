import test from "@playwright/test";

test('login test', async ({page})=>{
    await page.goto(process.env.BASE_URL!)
    await page.getByPlaceholder('Username').fill(process.env.BASE_USER!)
     await page.getByPlaceholder('Password').fill(process.env.BASE_PASS!)
     await page.locator("//button[normalize-space()='Login']").click();

})