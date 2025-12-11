// read multiple sheets from an Excel file and log each sheet's data
describe("Read Multiple Sheets", () => {
  it("logs data from all sheets", () => {
    const filePath = "cypress/fixtures/data/multiSheetData.xlsx";
    cy.task("readMultipleSheets", filePath).then((sheets) => {
      Object.entries(sheets).forEach(([name, rows]) => {
        cy.log(`Sheet: ${name}`);
        console.log(`${name}:`, rows);
      });
    });
  });
});