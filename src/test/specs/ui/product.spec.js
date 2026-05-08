import { test, expect } from '../../fixtures/BaseTest.js';
import ExcelUtils from '../../../main/utils/ExcelUtils.js';
import { allure } from "allure-playwright";

/**
 * Read test data at top level to generate separate tests for each row.
 */
const allData = await ExcelUtils.readExcel('src/test/resources/tri-party.xlsx', 'Personal_Loan');
const testData = allData.filter(row => row.Execute === 'Y');

test.describe('Tri-Party Journey Reports', () => {

    for (const data of testData) {
        test(`[${data.TUID}] ${data.ScenarioDiscription}`, async ({ productPage }) => {
            // Clean Suite Structure to match "Execution ID" grouping
            allure.suite("Tri-Party Automation Project"); // This shows as the top folder
            allure.subSuite(`Execution ID: ${data.TUID}`); // This shows as the execution folder
            
            console.log(`--- Starting execution for TUID: ${data.TUID} ---`);
            await productPage.selectProduct(data);
            console.log(`--- Execution for TUID: ${data.TUID} completed ---`);
        });
    }
});
