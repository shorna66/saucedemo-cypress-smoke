
describe('SauceDemo Checkout Smoke Tests', () => {

  beforeEach(() => {
    cy.visit('/');

    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.url().should('include', '/inventory.html');

    // Add a product to the cart
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Open cart and start checkout
    cy.get('.shopping_cart_link').click();
    cy.get('[data-test="checkout"]').click();

  });

  it('should open the checkout information page', () => {

    cy.url().should('include', '/checkout-step-one.html');

    cy.get('.title')
      .should('have.text', 'Checkout: Your Information');

  });

  it('should show an error when required information is empty', () => {

    cy.get('[data-test="continue"]').click();

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'First Name is required');

  });

  it('should accept customer information and continue', () => {

    cy.get('[data-test="firstName"]').type('John');
    cy.get('[data-test="lastName"]').type('Doe');
    cy.get('[data-test="postalCode"]').type('10001');

    cy.get('[data-test="continue"]').click();

    cy.url().should('include', '/checkout-step-two.html');

    cy.get('.title')
      .should('have.text', 'Checkout: Overview');

  });

  it('should display the order summary and total', () => {

    cy.get('[data-test="firstName"]').type('John');
    cy.get('[data-test="lastName"]').type('Doe');
    cy.get('[data-test="postalCode"]').type('10001');

    cy.get('[data-test="continue"]').click();

    cy.get('.cart_item')
      .should('have.length', 1);

    cy.get('.summary_subtotal_label')
      .should('be.visible');

    cy.get('.summary_total_label')
      .should('be.visible');

  });

});
