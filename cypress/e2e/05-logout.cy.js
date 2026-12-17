
describe('SauceDemo Logout Smoke Tests', () => {

  beforeEach(() => {
    cy.visit('/');

    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.url().should('include', '/inventory.html');
  });

  it('should logout successfully', () => {

    // Open the menu
    cy.get('#react-burger-menu-btn').click();

    // Click logout
    cy.get('[data-test="logout-sidebar-link"]').click();

    // Verify redirection to login page
    cy.url().should('eq', 'https://www.saucedemo.com/');

    cy.get('[data-test="login-button"]')
      .should('be.visible');

  });

 
it('should prevent access to inventory after logout', () => {

  // Logout
  cy.get('#react-burger-menu-btn').click();
  cy.get('[data-test="logout-sidebar-link"]').click();

  // Verify login page
  cy.get('[data-test="login-button"]').should('be.visible');

  // Try accessing inventory directly
  cy.request({
    url: '/inventory.html',
    failOnStatusCode: false,
    followRedirect: false
  }).then((response) => {

    expect(response.status).to.be.oneOf([302, 401, 403, 404]);

  });

});


});
