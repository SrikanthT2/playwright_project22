import test from "@playwright/test";

test('checking exact option', async ({page})=>{
    let Expected= 'cricket';
    let exit_item = false
    await page.goto('https://www.ebay.com/');
    await page.waitForTimeout(3000);
    const listbox = await page.locator('#gh-cat');
    const all_elemnts=  listbox.locator('option');
    const count_elements= await all_elemnts.all();
    console.log(`all elements are ${count_elements.length}`)
    for (const element of count_elements) {
        let actual_options=await  element.innerText();
        console.log(actual_options)
        if(actual_options.toUpperCase().match(Expected.toUpperCase())){

            exit_item=true;
            break
        }
        
    

        
    }
    if(exit_item){
        console.log(`print value ${Expected}`) 

    }
    else
        console.log(`print value ${Expected}`) 

    

})