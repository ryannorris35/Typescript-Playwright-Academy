import { test, expect } from '@playwright/test';
import { url } from 'node:inspector';
import { title } from 'node:process';
import { text } from 'node:stream/consumers';

//check error message for old password using css selector
    test('Browser Context Playwright test', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const username = page.locator('#username');      
    const password = page.locator("[type='password']");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/"); 
    console.log(await page.title()); 
    //use css or xpath next 

    await username.fill("rahulshettyacademy"); // input this '#username' into the selectorhub and it will show you the element that it is selecting, this is a good way to verify that you are selecting the correct element.
    await page.locator("[type='password']").fill("learning"); //input"[type='password']" to selector hub too. Most importantly compare this with username above, these are different ways of using css to locate the element, we can use id, class, attribute etc.
    await page.locator('#signInBtn').click();
    console.log(await page.locator("[style*='block']").textContent()); //use the console.log to verify the error message this way to verify any text with .textContent(();
    await expect(page.locator("[style*='block']")).toContainText("Old password \"learning\" is no longer valid. Please use the new password \"Learning@830$3mK2\"."); //use the expect to verify the error message with explicit text. This is a better way to verify the error message because it will fail the test if the error message is not explicitly correct.
  });

    test('login with incorrect password and verify error message with textContent and expect', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const username = page.locator('#username');      
    const password = page.locator("[type='password']");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/"); 
    console.log(await page.title()); 

    await username.fill("");
    await username.fill("rahulshettyacademy");
    await password.fill("");
    await password.fill("!@#");
    await page.locator('#signInBtn').click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect username/password."); //use the expect to verify the error message with explicit text. This is a better way to verify the error message because it will fail the test if the error message is not explicitly correct.
  });


    test('login successfully with new password and verify using first elements via .first in console.log and technically the second ', async ({ browser }) => {  
    const context = await browser.newContext();
    const page = await context.newPage();
    const username = page.locator('#username');      
    const password = page.locator("[type='password']");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/"); 
    console.log(await page.title()); 

    await username.fill("");
    await username.fill("rahulshettyacademy");
    await password.fill("");
    await password.fill("Learning@830$3mK2");
    await page.locator('#terms').check();
    await page.locator('#signInBtn').click();
    console.log(await page.locator(".card-body a").first().textContent()); //.first() is used to select the first element of the locator, in this case the first link in the card-body. This is a good way to verify that we have logged in successfully by checking the text of the first link.
    console.log(await page.locator(".card-body a").nth(1).textContent()); //.nth(1) is used to select the second element of the locator, in this case the second link in the card-body. This is a good way to verify that we have logged in successfully by checking the text of the second link.
  });


    test('Login and verify elements on shop page using new variable cardTitles and an assertion .allTextContents to verify all titles (this gives you an array', async ({ browser }) => {  
      
    const context = await browser.newContext();
    const page = await context.newPage();
    const username = page.locator('#username');      
    const password = page.locator("[type='password']");
    const cardTitles = page.locator(".card-body a"); //use the console.log to verify the error message this way to verify any text with .textContent(();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/"); 
    console.log(await page.title()); 
    await username.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    await page.locator('#terms').check();
    await page.locator('#signInBtn').click();
    console.log(await cardTitles.first().textContent()); //.first() is used to select the first element of the locator, in this case the first link in the card-body. This is a good way to verify that we have logged in successfully by checking the text of the first link.
    console.log(await cardTitles.nth(1).textContent()); //.nth(1) is used to select the second element of the locator, in this case the second link in the card-body. This is a good way to verify that we have logged in successfully by checking the text of the second link.
    const allTitles = await cardTitles.allTextContents(); //textContent is used to get the text of all the elements in the locator, in this case all the links in the card-body. This is a good way to verify that we have logged in successfully by checking the text of all the links.
    console.log(allTitles);
  }); 



test.only('Radio Buttons and Drop downs', async ({ page }) => {

  //static dropdowns will usualluy be identified as 'selecelt'
  

    await page.goto('https://rahulshettyacademy.com/loginpagePractise');
    const signInBtn = page.locator('#signInBtn');
    const username = page.locator('#username');
    await username.fill("rahulshettyacademy"); 
    const password = page.locator("[type='password']");
    await password.fill("Learning@830$3mK2");
    const dropdown1 = page.locator("select.form-control"); //this is used to locate the dropdown element, you can use any locator strategy to locate the dropdown element, in this case we are using the css selector to locate the dropdown element.
    await dropdown1.selectOption("consult"); //this is used to select the option from the dropdown, you can use the value, label or index to select the option. In this case we are using the value to select the option.
    await page.locator(".radiotextsty").last().check(); //this is used to check the radio button, if you want to uncheck it, you can use .first().uncheck(); //this is used to check the radio button, if you want to uncheck it, you can use .first().uncheck();
    await page.locator("#okayBtn").click(); //this is used to click the ok button on the alert, you can also use page.locator("#cancelBtn").click(); to click the cancel button on the alert. 
    console.log(await page.locator(".radiotextsty").last().isChecked()); //this is used to verify that the radio button is checked, you can also use expect(page.locator(".radiotextsty").first()).toBeChecked(); to verify that the first radio button is checked.
    await expect(page.locator(".radiotextsty").last()).toBeChecked(); //this is used to verify that the radio button is checked, you can also use expect(page.locator(".radiotextsty").first()).toBeChecked(); to verify that the first radio button is checked.
    await page.locator("#terms").click(); //this is used to check the terms and conditions checkbox, you can also use page.locator("terms").uncheck(); to uncheck the terms and conditions checkbox.
    expect( await page.locator("#terms").isChecked()); //this is used to verify that the terms and conditions checkbox is checked, you can also use expect(page.locator("terms")).toBeChecked(); to verify that the terms and conditions checkbox is checked.
  
  }); 
    //  await page.locator('#signInBtn').click();
    //dropdown.selectOption("stud"); 
    //dropdown.selectOption("teach"); 
  //page.pause(); //opens an inspector and pauses the test so you can see what is happening before the test ends
  


test('Blinking text checker and opening child window to check header', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const username = page.locator('#username');
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  const documentLink = page.locator ("[href*='documents-request']"); //this is used to locate the document link on the page, you can use any locator strategy to locate the document link, in this case we are using the css selector to locate the document link, you can also use xpath or any other locator strategy to locate the document link.
  const [newPage] = await Promise.all([
  context.waitForEvent('page'),
  documentLink.click(),
]); //new page is opened

 await newPage.waitForLoadState();
  const text = await newPage.locator(".red").textContent();
  const arrayText = text.split("@"); //this is used to split the text into an array, you can use any delimiter to split the text, in this case we are using a space to split the text.
  const domain = arrayText[1].split(" ")[0]; //this is used to split the second element of the array into another array, you can use any delimiter to split the text, in this case we are using a space to split the text, and then we are taking the first element of the new array to get the domain name. 
  console.log(domain);
  await page.locator("#username").fill(domain); //this is used to type the domain name into the username field, you can also use page.locator("#username").fill(domain); to fill the username field with the domain name, but it is better to use type because it simulates the user typing the text into the field, while fill will just fill the field with the text without simulating the user typing.
  await page.pause(); //this is used to pause the test so you can see what is happening before the test ends, you can also use page.pause(); to pause the test, but it is better to use page.pause(); to pause the test because it will open the inspector and allow you to see what is happening on the page before the test ends.  
  console.log(await page.locator("#username").inputValue()); //this is used to verify that the username field is filled with the domain name, you can also use expect(page.locator("#username")).toHaveValue(domain); to verify that the username field is filled with the domain name, but it is better to use textContent because it will give you the actual text of the element, while toHaveValue will just check if the value of the element is equal to the expected value.
  }); 


