const {test} = require ('@playwright/test');

test('childbrowser validation', async ({browser}) => {


    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const blinkText = page.locator("[href*='documents-request']");

    const [newPage] = await Promise.all([

        context.waitForEvent('page'),
        blinkText.click()]

    );
   const title =await newPage.locator(".red").textContent();
   console.log(title);

   const email  = title.split("@")[1];
   const domain = email.split(" ")[0];
   console.log(domain);
   await page.locator("#username").fill(domain);

   console.log(await page.locator("#username").inputValue());



});