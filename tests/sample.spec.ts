import test from "@playwright/test";

test('count all elements in dropdown', async ({page})=>{
    await page.goto('https://qa-practice.razvanvancea.ro/register.html');
    await page.waitForTimeout(3000);
    const element = await page.locator('#countries_dropdown_menu');

    const all_elements=await page.locator("option");
    const count_option= await all_elements.all();
    console.log(`no of options are ${count_option.length}`)
    for (const element of count_option) {

        console.log((await element.innerText()).trim())
        
    }

})