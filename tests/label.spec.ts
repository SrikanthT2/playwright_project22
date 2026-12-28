import test from "@playwright/test";
import { link } from "node:fs";

test('Validate the playwright options', async ({page})=>{
    await page.goto('https://qa-practice.razvanvancea.ro/');
    await page.waitForTimeout(3000)
    await page.getByText('Forms', {exact:true}).click({force:true});
    await page.getByRole('link',{name:'Register'}).click({force : true});
    await page.getByPlaceholder('Enter first name').fill("sri");
    await page.getByPlaceholder('Enter last name').fill("kanth");
    await page.getByLabel('Phone number').fill("8952121245");
    await page.getByRole('combobox').selectOption("India");
    await page.getByRole  ('button', {name: 'Password'}).fill("sri@65626");
    await page.getByText('I agree with the terms and conditions').click();
    await page.getByRole('button', {name: 'Register'}).click();
    
})