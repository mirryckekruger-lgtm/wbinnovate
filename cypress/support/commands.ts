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

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Programmatic CAS login establishing app session.
       */
      login(): Chainable<void>;
    }
  }
}
export {};

Cypress.Commands.add("login", () => {
  cy.session(
    "userLogin",
    () => {
      cy.visit("/");
      cy.url().should("include", "/login");

      cy.env(["user"]).then(({ user }) => {
        cy.get("#email").type(user.username);
        cy.get("#password").type(user.password);
        cy.get("button[type=submit]").click();
      });
    },
    {
      validate() {
        cy.url().should(
          "contain",
          "https://qa.maintenance.wcinnovate.co.za/work-orders",
        );
      },
    },
  );
});
