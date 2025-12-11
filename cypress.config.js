const { defineConfig } = require("cypress");
const xlsx = require("xlsx");

function columnNumberToLetter(colNum) {
  let letter = "";
  while (colNum > 0) {
    let mod = (colNum - 1) % 26;
    letter = String.fromCharCode(65 + mod) + letter;
    colNum=Math.floor((colNum-mod)/26)
  }
  return letter;
}

module.exports = defineConfig({
  projectId: "traxs6",
  video: true,
  e2e: {
    setupNodeEvents(on, config) {
      
      on("task", {
        // Read employee data from an Excel file
        readExcelFile(filePath) {
          try {
            const workbook = xlsx.readFile(filePath);
            const sheet = workbook.Sheets[workbook.SheetNames[0]];
            return xlsx.utils.sheet_to_json(sheet);
          } catch (error) {
            console.error("Error reading Excel file:", error);
            throw new Error("Failed to read Excel file");
          }
        },

        // Write employee data to an Excel file
        writeEmployeeData({ filePath, data }) {
          try {
            const worksheet = xlsx.utils.json_to_sheet(data);
            const workbook = xlsx.utils.book_new();
            xlsx.utils.book_append_sheet(
              workbook,
              worksheet,
              "EmployeeDetails"
            );
            xlsx.writeFile(workbook, filePath);
            return null;
          } catch (error) {
            console.error("Error writing to Excel file:", error);
            throw new Error("Failed to write to Excel file");
          }
        },

        // Update a specific cell in the Excel file
        updateExcelCell({ filePath, sheetName, row, column, newValue }) {
          try {
            const workbook = xlsx.readFile(filePath);
            const worksheet = workbook.Sheets[sheetName];
            if (!worksheet) {
              throw new Error(`Sheet "${sheetName}" not found`);
            }
            const colLetter = columnNumberToLetter(column);
            const cellAddress = `${colLetter}${row}`;
            worksheet[cellAddress] = { t: "s", v: newValue };
            xlsx.writeFile(workbook, filePath);
            return null;
          } catch (error) {
            console.error("Error updating Excel cell:", error);
            throw new Error("Failed to update Excel cell");
          }
        },
        // Read multiple sheets and return data from all
        readMultipleSheets(filePath) {
          try {
            const workbook = xlsx.readFile(filePath);
            const result = {};
            workbook.SheetNames.forEach((sheetName) => {
              const sheet = workbook.Sheets[sheetName];
              result[sheetName] = xlsx.utils.sheet_to_json(sheet);
            });
            return result;
          } catch (error) {
            console.error(
              "Error reading multiple sheets from Excel file:",
              error
            );
            throw new Error("Failed to read multiple sheets from Excel file");
          }
        },
        // Update login status in the Excel sheet
        updateLoginStatus({ filePath, sheetName, rowIndex, status }) {
          try {
            const workbook = xlsx.readFile(filePath);
            const sheet = workbook.Sheets[sheetName];
            const cellAddress = xlsx.utils.encode_cell({ r: rowIndex, c: 2 });
            sheet[cellAddress] = { t: "s", v: status };
            xlsx.writeFile(workbook, filePath);
            return null;
          } catch (error) {
            console.error("Error updating login status in Excel file:", error);
            throw new Error("Failed to update login status in Excel file");
          }
        },
        // filter data from the Excel file based on a specific column value (e.g., department)
        filterEmployeesByDepartment({ filePath, department }) {
          try {
            const workbook = xlsx.readFile(filePath);
            const sheet = workbook.Sheets[workbook.SheetNames[0]];
            const data = xlsx.utils.sheet_to_json(sheet);
            const filteredData = data.filter(
              (row) => row.Department === department
            );
            return filteredData;
          } catch (error) {
            console.error("Error filtering employees by department:", error);
            throw new Error("Failed to filter employees by department");
          }
        },
      });

      return config;
    },
  },
});
