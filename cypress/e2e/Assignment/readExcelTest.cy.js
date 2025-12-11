// read Excel file and log each row
describe("Read Excel Test", () => {
  it("should read and log each row", () => {
    const filePath = "cypress/fixtures/data/testData.xlsx";
    cy.readExcel(filePath).then((rows) => {
      rows.forEach((row) => {
        cy.log(`Username: ${row.username}, Password: ${row.password}`);
        console.log(row);
      });
    });
  });
});