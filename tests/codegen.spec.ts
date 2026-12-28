import test from "@playwright/test";

test('validate codegen',async ({page})=>{
    await page.getByRole('heading', { name: 'Register Form' }).click();
    await page.getByRole('heading', { name: 'Register Form' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill('sriknth');
    await page.getByRole('textbox', { name: 'Last Name Phone number Country' }).click();
    await page.getByRole('textbox', { name: 'Last Name Phone number Country' }).fill('tirlangi');
    await page.getByRole('textbox', { name: 'Enter phone number' }).click();
    await page.getByRole('textbox', { name: 'Enter phone number' }).fill('8688142555');
    await page.locator('#countries_dropdown_menu').selectOption('Aruba');
    await page.getByRole('textbox', { name: 'Enter email' }).click();
    await page.getByRole('textbox', { name: 'Enter email' }).fill('test@gmail.com');

    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('test@123');
    await page.getByRole('checkbox', { name: 'I agree with the terms and' }).check();
    await page.getByRole('button', { name: 'Register' }).click();
    await page.getByText('The account has been').click();
    await page.getByText('The account has been').click();
})