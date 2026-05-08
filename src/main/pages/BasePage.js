import { expect } from '@playwright/test';
import ReuseMethod from '../utils/ReuseMethod.js';

/**
 * BasePage class to be extended by all other Page Objects.
 * Contains core page reference and generic framework utilities.
 */
class BasePage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
    }

    /**
     * Generic method to wait for a short duration
     * @param {number} ms 
     */
    async wait(ms) {
        await this.page.waitForTimeout(ms);
    }

    /**
     * Captures a screenshot using the generic ReuseMethod
     * @param {string} tuid 
     * @param {string} stepName 
     */
    async takeScreenshot(tuid, stepName) {
        await ReuseMethod.Screenshot(this.page, tuid, stepName);
    }
}

export default BasePage;
