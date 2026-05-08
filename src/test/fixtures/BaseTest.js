import { test as base } from '@playwright/test';
import ProductPage from '../../main/pages/ProductPage.js';
import ApiUtils from '../../main/utils/ApiUtils.js';

/**
 * Custom fixture for Dependency Injection.
 * Set up for Tri-Party project using ProductPage.
 */
export const test = base.extend({
    productPage: async ({ page }, use) => {
        const productPage = new ProductPage(page);
        await use(productPage);
    },
    apiUtils: async ({ request }, use) => {
        const apiUtils = new ApiUtils(request);
        await use(apiUtils);
    },
});

export const expect = base.expect;
