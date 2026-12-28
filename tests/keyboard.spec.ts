import test from "@playwright/test";

test('validating keyboard actions', async ({page})=>{
    await page.goto('https://google.com')
    await page.waitForTimeout(3000)
    await page.keyboard.type('srikanth')
    for(let i=1; i<=5; i++){
        await page.waitForTimeout(3000)
        await page.keyboard.press('ArrowDown')

    }
    await page.keyboard.press('Enter')
})