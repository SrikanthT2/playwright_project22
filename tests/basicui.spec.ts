import test from "@playwright/test";

test('validate register form', async ({page})=>{
    await page.goto("https://qa-practice.netlify.app/register");
    await page.waitForTimeout(3000);
    await page.locator("input#firstName").fill("tirlangi");
    await page.locator("input.form-control").nth(1).fill("srikanth");
    await page.locator("div.form-group>#phone").fill("5154545121212");
    await page.locator("//select[@id='countries_dropdown_menu']").selectOption("India");
    await page.locator("input#emailAddress").fill("test@gmail.com");
    await page.locator("//input[@type='password']").fill("Sri@23445");
    await page.locator("input#exampleCheck1").click();
    await page.locator("button#registerBtn").click();
})