const {test,expect} = require('@playwright/test');
test.describe.configure({mode:'parallel'});
test('Morevalidation', async({page})=>{


    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://google.com");
    // await page.goBack();
    // await page.goForward();
    // await page.reload();
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();


    //  handle the popups

    page.on('dialog', dialog => dialog.accept());
    await page.locator("#confirmbtn").click();

    //mouse hover 

    await page.locator("#mousehover").hover();

    //how to handle the frames

    const framePage=  await page.frameLocator("#courses-iframe");
    await framePage.locator("li a[href*='lifetime-access']:visible").click();
    const textCheck=await framePage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);
   
    





});

test('Morevalidation screnshot', async({page})=>{


    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://google.com");
    // await page.goBack();
    // await page.goForward();
    // await page.reload();
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path:'particular.png'});
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    await page.screenshot({path:'screenshot.png'});


});

test('Visual Testing', async({page})=>{


    await page.goto("https://google.com/");
    expect(await page.screenshot()).toMatchSnapshot('visualSnapchat.png');


});
