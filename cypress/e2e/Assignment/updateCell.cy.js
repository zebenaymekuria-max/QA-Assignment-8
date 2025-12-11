// update the excel cell in the EmployeeDetails sheet
describe("Update Excel Cell", () => {
  it("updates salary", () => {
    const filePath = "cypress/fixtures/data/employeeinformation.xlsx";
    const sheetName = "EmployeeDetails";
    const row = 3; 
    const column = 4; 
    const newValue = "10000";
    cy.updateExcel({ filePath, sheetName, row, column, newValue });
  });
});