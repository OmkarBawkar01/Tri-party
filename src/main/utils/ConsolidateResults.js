import fs from 'fs';
import path from 'path';
import ExcelJS from 'exceljs';

async function consolidateReports() {
    const dir = 'reports/OfferDetails';
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.xlsx') && f.startsWith('Offer_Details_'));
    
    if (files.length === 0) {
        console.log("No individual reports found to consolidate.");
        return;
    }

    const consolidatedWorkbook = new ExcelJS.Workbook();
    const worksheet = consolidatedWorkbook.addWorksheet('Consolidated Results');
    
    let allData = [];
    let headers = [];

    for (const file of files) {
        const filePath = path.join(dir, file);
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(filePath);
        const ws = workbook.getWorksheet(1);

        if (!ws) continue;

        if (headers.length === 0) {
            ws.getRow(1).eachCell((cell, colNumber) => {
                headers[colNumber] = cell.value;
            });
            worksheet.columns = headers.map(h => ({ header: h, key: h }));
        }

        ws.eachRow((row, rowNumber) => {
            if (rowNumber === 1) return;
            const rowData = {};
            row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
                rowData[headers[colNumber]] = cell.value;
            });
            allData.push(rowData);
        });
    }

    worksheet.addRows(allData);
    const outputPath = 'reports/OfferDetails/Consolidated_Offer_Details.xlsx';
    await consolidatedWorkbook.xlsx.writeFile(outputPath);
    console.log(`Consolidated report generated: ${outputPath}`);
}

consolidateReports().catch(console.error);
