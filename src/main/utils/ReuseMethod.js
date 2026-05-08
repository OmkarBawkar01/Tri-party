import { expect } from '@playwright/test';

import { allure } from "allure-playwright";

class ReuseMethod {
    /**
     * Reusable method for dropdown selection using role="option"
     * @param {import('@playwright/test').Page} page 
     * @param {string} value - The text of the option to select
     */
    static async getDropDownOption(page, value) {
        if (!value || value.trim() === "" || value === "null") return;
        console.log(`Selecting value: ${value} from dropdown (role="option")`);

        // Use Playwright's role-based locator for better reliability
        const optionLocator = page.getByRole('option', { name: value, exact: true });

        await optionLocator.waitFor({ state: 'visible', timeout: 30000 });
        await optionLocator.click();
        
        // Auto-capture screenshot after selection
        await this.Screenshot(page, "Selection", `Selected_${value.replace(/ /g, '_')}`);
    }

    /**
     * Scroll to element and center it in the viewport
     * @param {import('@playwright/test').Page} page 
     * @param {import('@playwright/test').Locator} locator 
     */
    static async scrollToElementAndCenter(page, locator) {
        await locator.scrollIntoViewIfNeeded();
    }

    /**
     * Click an element using JavaScript
     * @param {import('@playwright/test').Page} page 
     * @param {import('@playwright/test').Locator} locator 
     */
    static async clickUsingJS(page, locator) {
        await locator.evaluate((node) => node.click());
    }

    /**
     * Capture a screenshot with a descriptive step name and attach to Allure
     * @param {import('@playwright/test').Page} page 
     * @param {string} tuid 
     * @param {string} stepName 
     */
    static async Screenshot(page, tuid, stepName) {
        const path = `reports/screenshots/${tuid || 'Step'}_${stepName.replace(/ /g, '_')}.png`;
        const screenshotBuffer = await page.screenshot({ path });
        
        // Attach to Allure Report
        try {
            await allure.attachment(stepName, screenshotBuffer, "image/png");
        } catch (error) {
            // Ignore if allure is not initialized (e.g. non-playwright environment)
        }
    }

    /**
     * Wait for global loader to disappear
     * @param {import('@playwright/test').Page} page 
     * @param {string} loaderXpath 
     * @param {number} timeoutMs 
     */
    static async waitForLoader(page, loaderXpath = "//div[@class='loader']", timeoutMs = 120000) {
        console.log("Waiting for loader to disappear...");
        try {
            const loader = page.locator(loaderXpath);
            await loader.waitFor({ state: 'hidden', timeout: timeoutMs });
        } catch (error) {
            console.warn("Loader did not disappear within timeout or was never visible.");
        }
    }

    /**
     * Select a date from an Angular-style datepicker
     * @param {import('@playwright/test').Page} page 
     * @param {string} dob - Date string (e.g., "15-JAN-1990" or "1990-01-15")
     */
    static async selectDate(page, dob) {
        if (!dob) return;
        console.log(`Selecting Date of Birth: ${dob}`);

        let day, month, year;

        // More robust Date object detection
        if (dob instanceof Date || (typeof dob === 'object' && typeof dob.getFullYear === 'function')) {
            // Handle Date object
            day = dob.getDate().toString();
            year = dob.getFullYear().toString();
            const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEPT", "OCT", "NOV", "DEC"];
            month = monthNames[dob.getMonth()];
        } else {
            // Handle string
            const dobStr = dob.toString();
            
            // If it looks like a Date.toString() output "Mon Sep 16 1996...", try to parse it
            if (dobStr.includes('GMT') || dobStr.length > 20) {
                const parsedDate = new Date(dobStr);
                if (!isNaN(parsedDate.getTime())) {
                    day = parsedDate.getDate().toString();
                    year = parsedDate.getFullYear().toString();
                    const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEPT", "OCT", "NOV", "DEC"];
                    month = monthNames[parsedDate.getMonth()];
                }
            }
            
            if (!year) {
                const parts = dobStr.split(/[- /]/);
                if (parts.length < 3) return;

                if (parts[2] && parts[2].length === 4) { // DD-MM-YYYY
                    day = parseInt(parts[0], 10).toString();
                    month = parts[1].toUpperCase();
                    year = parts[2];
                } else if (parts[0] && parts[0].length === 4) { // YYYY-MM-DD
                    year = parts[0];
                    month = parts[1];
                    day = parseInt(parts[2], 10).toString();
                } else {
                    // Fallback for other formats or unexpected splits
                    const parsedDate = new Date(dobStr);
                    if (!isNaN(parsedDate.getTime())) {
                        day = parsedDate.getDate().toString();
                        year = parsedDate.getFullYear().toString();
                        const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEPT", "OCT", "NOV", "DEC"];
                        month = monthNames[parsedDate.getMonth()];
                    }
                }

                // Map numeric month to short name if necessary
                const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEPT", "OCT", "NOV", "DEC"];
                if (month && !isNaN(month)) {
                    month = monthNames[parseInt(month, 10) - 1];
                }
            }
        }

        if (!year || !month || !day) {
            console.error(`Could not parse date: ${dob}`);
            return;
        }

        console.log(`Parsed Date -> Year: ${year}, Month: ${month}, Day: ${day}`);

        // 1. Click on the Period Button (e.g., "JAN 1990") to switch to Month view
        const periodButton = page.locator('button.mat-calendar-period-button');
        await periodButton.waitFor({ state: 'visible' });
        
        let initialHeader = await periodButton.innerText();
        console.log(`Current calendar header: ${initialHeader}`);
        
        await periodButton.click();
        await page.waitForTimeout(1000); // Give it more time

        // 2. Click AGAIN to switch to Year Range view if needed
        let secondHeader = await periodButton.innerText();
        console.log(`Header after first click: ${secondHeader}`);
        
        // If we are already in a year range view (e.g., "1968 – 1991"), don't click again.
        // If we are in a month/year view (e.g., "JAN 1990" or "1990"), click to get to range.
        if (!secondHeader.includes('–') && !secondHeader.includes('-')) {
            await periodButton.click();
            await page.waitForTimeout(1000);
            let finalHeader = await periodButton.innerText();
            console.log(`Header after second click (Year Range): ${finalHeader}`);
        }

        // 3. Select Year
        const yearLocator = page.locator(`.mat-calendar-body-cell-content:has-text("${year}")`).first();
        
        // Navigation logic for years outside current view
        const prevButton = page.locator('button.mat-calendar-previous-button');
        const nextButton = page.locator('button.mat-calendar-next-button');
        
        let attempts = 0;
        while (!(await yearLocator.isVisible()) && attempts < 10) {
            const periodText = await periodButton.innerText(); // e.g., "1968 – 1991"
            const years = periodText.match(/\d{4}/g);
            
            if (years && years.length >= 2) {
                const startYear = parseInt(years[0], 10);
                const endYear = parseInt(years[1], 10);
                
                if (parseInt(year, 10) < startYear) {
                    await prevButton.click();
                } else if (parseInt(year, 10) > endYear) {
                    await nextButton.click();
                } else {
                    break;
                }
            } else {
                // Fallback: try next then prev
                if (attempts < 5) await nextButton.click();
                else await prevButton.click();
            }
            await page.waitForTimeout(500);
            attempts++;
        }
        await yearLocator.click();

        // 4. Select Month
        const monthLocator = page.locator(`.mat-calendar-body-cell-content:has-text("${month}")`).first();
        await monthLocator.waitFor({ state: 'visible' });
        await monthLocator.click();

        // 5. Select Day
        const dayLocator = page.locator(`.mat-calendar-body-cell-content`).filter({ hasText: new RegExp(`^\\s*${day}\\s*$`) }).first();
        await dayLocator.waitFor({ state: 'visible' });
        await dayLocator.click();

        // Auto-capture screenshot after date selection
        await this.Screenshot(page, "Date", `DateSelected_${dob.toString().split(' ')[0]}`);
    }

    /**
     * Generate a random 10-digit Indian mobile number starting with 6, 7, 8, or 9
     * @returns {string} 
     */
    static generateRandomMobileNumber() {
        const startsWith = ['6', '7', '8', '9'];
        const firstDigit = startsWith[Math.floor(Math.random() * startsWith.length)];
        let remainingDigits = "";
        for (let i = 0; i < 9; i++) {
            remainingDigits += Math.floor(Math.random() * 10).toString();
        }
        return firstDigit + remainingDigits;
    }
}

export default ReuseMethod;
