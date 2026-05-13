import { test, expect } from '../../fixtures/BaseTest.js';
import ExcelUtils from '../../../main/utils/ExcelUtils.js';
import { allure } from "allure-playwright";
import AIAgent from '../../../main/utils/AIAgent.js';

/**
 * Read test data at top level to generate separate tests for each row.
 */
const allData = await ExcelUtils.readAllSheets('src/test/resources/tri-party.xlsx');
const testData = allData.filter(row => row.Execute === 'Y');

test.describe('Tri-Party Journey Reports', () => {

    test.afterEach(async ({ page }, testInfo) => {
        if (testInfo.status === 'failed') {
            const screenshot = await page.screenshot();
            // Call the AI Agent to analyze why it failed
            await AIAgent.analyzeFailure(testInfo.error, testInfo.title, screenshot);
        }
    });

    for (const data of testData) {
        test(`[${data.TUID}] ${data.ScenarioDiscription}`, async ({ productPage }) => {
            // Clean Suite Structure to match "Execution ID" grouping
            allure.suite("Tri-Party Automation Project"); 
            allure.subSuite(`Execution ID: ${data.TUID}`); 
            
            console.log(`--- Starting execution for TUID: ${data.TUID} ---`);
            await productPage.selectProduct(data);
            console.log(`--- Execution for TUID: ${data.TUID} completed ---`);
        });
    }
});
