import { test, expect } from '@playwright/test';

test('Sign in and check banner using api wait', async ({ browser }) => {
  

 const context = await browser.newContext();
 const page = await context.newPage();
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
  await page.locator('#userEmail').click(); // to get this locator, dev tools, use id selector then the name (userName), # will act as the selector (you need to add that yourself) when using id selector, if you are using class selector, you need to use . instead of #, if you are using attribute selector, you need to use [] and then the attribute name and value. This is a good way to locate elements because it is very specific and will not change even if the layout of the page changes.
  await page.locator('#userEmail').fill('ryannorris35@googlemail.com');
  await page.locator('#userPassword').click();
  await page.locator('#userPassword').fill('Password12!');
  await page.locator('#login').click();
 // await page.waitForLoadState('networkidle'); //GOOD PRACTICE !!! wait for the page to load completely before trying to locate the banner, this is important because if the page is not loaded completely, the banner may not be visible and the test will fail.
 await page.locator(".card-body b").first().waitFor(); //wait for the banner to be visible before trying to locate it, this is important because if the banner is not visible, the test will fail.
 const titles = await page.locator(".card-body b").allTextContents();
  console.log(titles);
  
  });


test('@Web Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "anshika@gmail.com";
   const productName = 'zara coat 3';
   const products = page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles); 
 
})

test('e2e test. Scan all products, add specific product to cart, payment method, place order, confirmation page, order history, locate purchase', async ({ page }) => {

  const email = "ryannorris35@googlemail.com";
  const productName = 'ZARA COAT 3';
  const products = page.locator(".card-body");
  await page.goto("https://rahulshettyacademy.com/client");
  await page.locator("#userEmail").fill(email);
  await page.locator("#userPassword").fill("Password12!");
  await page.locator("[value='Login']").click();
  await page.waitForLoadState('networkidle');
  await page.locator(".card-body b").first().waitFor();
  const titles = await page.locator(".card-body b").allTextContents();
  console.log(titles);
  
  const count = await products.count();
  for (let i = 0; i < count; ++i) {
    const text = await products.nth(i).locator("b").textContent();

    if (text.trim() === productName) {
      await products.nth(i).locator("text=Add To Cart").click();
      break;
    }
  }
  await expect(page.locator('#toast-container'))
    .toContainText('Product Added To Cart');

  // Go to cart
      await page.locator("[routerlink*='cart']").click();
      await page.locator("div li").first().waitFor();
   const bool = await page.locator(`h3:has-text("${productName}")`).isVisible();
   expect(bool).toBeTruthy();
   const checkoutButton = page.getByRole('button', { name: 'Checkout' });
      await expect(checkoutButton).toBeVisible();
      await checkoutButton.click();
      await page.getByPlaceholder('Select Country').pressSequentially("ind", { delay: 150 }) 
   const dropdown = page.locator(".ta-results");
      await dropdown.waitFor();
   const optionsCount = await dropdown.locator("button").count(); //This gets how many options are in the dropdown
   for (let i = 0; i < optionsCount; ++i) { //This loops through each option one by one, i.e. i = 0 → first option, i = 1 → second option, i = 2 → third option
      const text = await dropdown.locator("button").nth(i).textContent(); //inds the i-th button, Gets its text
      if (text.trim() === "India") { //trim() → cleans messy text, || → gives multiple chances to match (e.g (text.trim() === "India" || text.trim() === "INDIA")
         await dropdown.locator("button").nth(i).click(); //When it finds the correct option → it clicks it
         break; //Stops the loop immediately after finding the match
      }
   }
      await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
      await page.locator(".action__submit").click();
      await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderId);
 
      await page.locator("button[routerlink*='myorders']").click();
      await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) { //
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
 
});