import test from "@playwright/test";

test('validate the select options', async ({page})=>{
    await page.goto('https://www.ebay.com/');
     await page.waitForTimeout(3000);
     await page.locator('#gh-cat').selectOption('Books');
     await page.waitForTimeout(3000);
     await page.locator('#gh-cat').selectOption({value:'625'})
      await page.waitForTimeout(3000);
      await page.locator('#gh-cat').selectOption({label:'Coins & Paper Money'});
            await page.waitForTimeout(3000);

            await page.locator('#gh-cat').selectOption({index:9})

     



    
})