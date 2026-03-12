describe("Login Tests", () => {
  beforeEach(() => {
    cy.login();
    cy.visit("/work-orders");
  });

  it("should successfully log in and redirect to work orders page", () => {
    // Additional validation that we're on the correct page
    cy.url().should(
      "eq",
      "https://qa.maintenance.wcinnovate.co.za/work-orders",
    );
  });
});
