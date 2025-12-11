// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// cypress/support/commands.js
Cypress.Commands.add("readExcel", (filePath) => {
  return cy.task("readExcelFile", filePath);
});

Cypress.Commands.add("writeEmployee", ({ filePath, data }) => {
  return cy.task("writeEmployeeData", { filePath, data });
});

Cypress.Commands.add("updateExcel", ({ filePath, sheetName, row, column, newValue }) => {
  return cy.task("updateExcelCell", { filePath, sheetName, row, column, newValue });
});
Cypress.Commands.add("filterDepartment", (filePath, department) => {
  return cy.task("filterEmployeesByDepartment", {
    filePath,
    filePath,
    department,
  });
});

// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
