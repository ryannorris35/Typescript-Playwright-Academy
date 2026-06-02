import { test, expect } from '@playwright/test';

test("Calendar Selection", async ({ page }) => {

    const day = 15;
    const month = 6; // June
    const year = 2027;

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");

    // Open the calendar
    await page.locator(".react-date-picker__inputGroup").click();

    // Navigate to year selection
    await page.locator(".react-calendar__navigation__label").click();
    await page.locator(".react-calendar__navigation__label").click();

    // Select the year
    await page.getByText(String(year)).click();

    // Wait for months and click correct month by index (0 = Jan)
    const monthButtons = page.locator(".react-calendar__year-view__months__month");
    await monthButtons.first().waitFor({ state: "visible" });
    await monthButtons.nth(month - 1).click();

    // Select the day
    await page.locator(`//abbr[text()='${day}']`).click();

    // Assert input values exactly as they appear in the UI
    const inputs = page.locator(".react-date-picker__inputGroup__input");
    const expectedValues = [String(month), String(day), String(year)];

    for (let i = 0; i < expectedValues.length; i++) {
        await expect(inputs.nth(i)).toHaveValue(expectedValues[i]);
    }

    // Log input values to console
    const values = [];
    for (let i = 0; i < await inputs.count(); i++) {
        values.push(await inputs.nth(i).inputValue());
    }
    console.log("Date Picker Input Values:", values);
});