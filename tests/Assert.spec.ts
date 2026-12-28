import test, { expect } from "@playwright/test";

test('validate the asertions', async ({page})=>{
    await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html');
    await page.waitForTimeout(3000);
    await expect(page.getByRole('heading',{name:'Login - Shop'})).toBeVisible();
    await page.getByPlaceholder('Enter email - insert admin@admin.com').fill('admin@admin.com');
    await expect.soft(page.getByPlaceholder('Enter email - insert admin@admin.com')).toHaveValue('admin@admin.com');
    const email = await page.getByPlaceholder('Enter email - insert admin@admin.com').inputValue();
    console.log(email);
    await page.getByPlaceholder('Enter Password - insert admin123').fill('admin123');
    await expect.soft(page.getByPlaceholder('Enter Password - insert admin123')).toHaveValue('admin123');
    const password= await page.getByPlaceholder('Enter Password - insert admin123').inputValue();
    await page.locator('#submitLoginBtn').click();
    await expect(page.getByRole('heading',{name:'SHOPPING CART'})).toHaveText(/SHOPPING CART/);

})