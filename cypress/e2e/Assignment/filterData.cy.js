// filter Data({ filePath, sheetName, column, value }) 
describe('Filter Data from Excel', () => {
    const filePath = "cypress/fixtures/data/employees.xlsx";
  const department = 'IT';

  it('should filter employees by department', () => {
    cy.filterDepartment(filePath,department);
    });
  });
