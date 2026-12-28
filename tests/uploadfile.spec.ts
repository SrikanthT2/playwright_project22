import test from "@playwright/test";
import path from "node:path";

test('upload a file ' ,async ({page})=>{
    const filepath= path.join(__dirname, "../Test_data/Book1.xlsx");
    await page.goto("https://qa-practice.razvanvancea.ro/file-upload.html");
    await page.waitForTimeout(3000);
    await page.locator('#file_upload').setInputFiles(filepath);
    await page.getByRole('button',{name:'Submit'}).click();
    const text= await page.locator('#file_upload_response').innerText();
    console.log(text)
} )
test('validate multiple files', async ({page})=>{
    const filepath1= path.join(__dirname,"../Test_data/Bhagya Shree Resume.docx")
    const filepath2= path.join(__dirname,"../Test_data/Book1.xlsx")
    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');
    await page.waitForTimeout(3000);
    await page.locator('#filesToUpload').setInputFiles([filepath1,filepath2]);
    const allfiles=await page.locator('ul#fileList>li').allInnerTexts();
    console.log(allfiles)


})