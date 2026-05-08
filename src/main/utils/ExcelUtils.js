import ExcelJS from 'exceljs';

class ExcelUtils {
    /**
     * Reads data from an Excel file and returns an array of objects.
     * Assumes first row is header.
     * @param {string} filePath - Path to the excel file.
     * @param {string} sheetName - Name of the worksheet.
     * @returns {Promise<Array<Object>>}
     */
    static async readExcel(filePath, sheetName) {
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(filePath);
        const worksheet = workbook.getWorksheet(sheetName);

        const data = [];
        const headers = [];

        if (!worksheet) {
            throw new Error(`Sheet ${sheetName} not found`);
        }

        worksheet.getRow(1).eachCell((cell, colNumber) => {
            headers[colNumber] = cell.value;
        });

        worksheet.eachRow((row, rowNumber) => {
            if (rowNumber === 1) return; // Skip header

            const rowData = {};
            row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
                const header = headers[colNumber];
                if (header) {
                    rowData[header] = cell.text ? cell.text.trim() : "";
                }
            });
            // Attach sheet name for context
            rowData._sheetName = sheetName;
            data.push(rowData);
        });

        return data;
    }

    /**
     * Reads all sheets from an Excel file and returns a flattened array of all rows.
     * @param {string} filePath 
     */
    static async readAllSheets(filePath) {
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(filePath);

        let allData = [];
        workbook.eachSheet((worksheet) => {
            const data = [];
            const headers = [];
            worksheet.getRow(1).eachCell((cell, colNumber) => {
                headers[colNumber] = cell.value;
            });

            worksheet.eachRow((row, rowNumber) => {
                if (rowNumber === 1) return;
                const rowData = {};
                row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
                    const header = headers[colNumber];
                    if (header) {
                        rowData[header] = cell.text ? cell.text.trim() : "";
                    }
                });
                rowData._sheetName = worksheet.name;
                data.push(rowData);
            });
            allData = allData.concat(data);
        });
        return allData;
    }
    /**
     * Writes data to an Excel file.
     * @param {Array<Object>} data - Array of objects to write.
     * @param {string} filePath - Path to the output excel file.
     * @param {string} sheetName - Name of the worksheet.
     */
    static async writeExcel(data, filePath, sheetName = 'Results') {
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet(sheetName);

        if (!data || data.length === 0) {
            console.log("No data provided to writeExcel");
            return;
        }

        // Get headers from first object keys
        const headers = Object.keys(data[0]);
        worksheet.columns = headers.map(header => ({ header: header, key: header }));

        worksheet.addRows(data);
        await workbook.xlsx.writeFile(filePath);
        console.log(`Data successfully written to ${filePath}`);
    }
}

export default ExcelUtils;
