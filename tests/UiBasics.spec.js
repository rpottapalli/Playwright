const {test, expect}  =  require('@playwright/test');
const { promises } = require('node:dns');

test('Browser Context',async ({browser})=> {


   // context is like isolated and fresh incongito window and which caries the cookies and storage
   //  browser - Is like a chrome and firefox 
   //  page - It is under the brower and it is tab under the browser

   const  context = await browser.newContext();
   const    page  = await context.newPage();
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  // console.log(await page.title());
   await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
   await page.locator("#username").fill("rahulshetty");
   await page.locator("#password").fill("Learning@830$3mK2");
   await page.locator("#signInBtn").click();
   console.log(await page.locator("[style*='block']").textContent());
   await expect(page.locator("[style*='block']")).toContainText("Incorrect");
   await page.locator("#username").fill("");
   await page.locator("#username").fill("rahulshettyacademy");
   await page.locator("#signInBtn").click();
   console.log(await page.locator(".card-body a").first().textContent());
   console.log(await page.locator(".card-body a").nth(1).textContent());
   const titles=await page.locator(".card-body a").allTextContents();
   
   console.log(titles);

});


test('page Context',async ({page,browser})=> {

    const context =await browser.newContext();
   // context is like isolated and fresh incongito window and which caries the cookies and storage
   //  browser - Is like a chrome and firefox 
   //  page - It is under the brower and it is tab under the browser

 
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");




  // console.log(await page.title());



   await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
   await page.locator("#username").fill("rahulshetty");
   await page.locator("#password").fill("Learning@830$3mK2");
   await page.locator(".form-control").selectOption("Consultant");
   await page.locator(".radiotextsty").last().click();
   await page.locator(".okayBtn").click();
   await expect(page.locator(".radiotextsty").last()).toBeChecked();
   console.log(await page.locator(".radiotextsty").last().isChecked());

   await page.locator("#terms").click();
   await expect(page.locator("#terms")).toBeChecked();
   await page.locator("#terms").uncheck();
   await expect(page.locator("#terms")).isChecked().toBeFalsy();
   const blinkText= page.locator(".blinkingText");

   
   const [newpage]  =  Promise.all([
   context.waitForEvent('page'),
   blinkText.click()]
   );
  console.log(await newpage.locator(".red").textContent());

});