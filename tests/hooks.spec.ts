import test from "@playwright/test";

test.beforeEach( async ({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.waitForTimeout(3000)
    await page.getByPlaceholder('Username').fill('Admin')
    await page.getByPlaceholder('Password').fill('admin123')
    await page.getByRole('button',{name: ' Login ' }).click()
    console.log("before execute")
    
})
test('applying before each', async ({page})=>{
        await page.locator('.oxd-text oxd-text--span oxd-main-menu-item--name').click()
    })
test('clicking on leave', async ({page})=>{
        await page.locator("//button[normalize-space()='Login']").click();
    })
 test.afterEach( async ({page})=>{
        page.close()
        console.log('after excution')

    })
