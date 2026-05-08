import ExcelJS from 'exceljs';

async function checkSheets() {
    const workbook = new ExcelJS.Workbook();
    try {
        await workbook.xlsx.readFile('src/test/resources/tri-party.xlsx');
        console.log("Found Sheets:");
        workbook.eachSheet(sheet => {
            console.log(`- '${sheet.name}'`);
        });
    } catch (e) {
        console.error("Error reading file:", e.message);
    }
}

checkSheets();
