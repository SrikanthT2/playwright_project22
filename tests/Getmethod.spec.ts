import test from "@playwright/test";

test('get methods validation', async ({page})=>{
    await page.goto("https://qa-practice.razvanvancea.ro/register.html");
    const formtext = await page.locator("form#registerForm>div label").allInnerTexts();
    console.log(formtext);
} )

test('get method text', async ({page})=>{
    await page.goto("https://www.google.com/");
    const get_text = await page.getByRole('link',{name:'Gmail'}).innerText();
    console.log(get_text);
    const data=await page.getByRole('link',{name:'Gmail'}).getAttribute('href')
    console.log(data);


})