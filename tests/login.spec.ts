import test from "@playwright/test";

test('to validate the methods', async ({page})=>{
    await page.goto('https://www.tatacliq.com/');
    const get_title= await page.title;
    console.log(get_title.length);
    const get_url= await page.url;
    console.log(get_url);
    console.log(get_url.length);
})