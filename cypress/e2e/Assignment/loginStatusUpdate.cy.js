// login status update test
describe("Login Test and Status Update", () => {
  it("updates login status", () => {
    const filePath = "cypress/fixtures/data/loginStatus.xlsx";
    const sheetName = "Sheet1";

    cy.task("readLoginData", filePath).then((rows) => {
      rows.forEach((user, index) => {
        const status = user.Password.length > 7 ? "active" : "failed";
        cy.task("updateLoginStatus", {
          filePath,
          sheetName,
          rowIndex: index + 1,
          status
        });
      });
    });
  });
});
