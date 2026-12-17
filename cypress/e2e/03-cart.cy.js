
describe('SauceDemo Cart Smoke Tests', () => {

  beforeEach(() => {
    cy.visit('/');

    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.url().should('include', '/inventory.html');
  });

  it('should add a product to the cart', () => {

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click();

    cy.get('.shopping_cart_badge')
      .should('have.text', '1');

  });

  it('should display the added product in the cart', () => {

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click();

    cy.get('.shopping_cart_link').click();

    cy.url().should('include', '/cart.html');

    cy.get('.cart_item')
      .should('have.length', 1);

    cy.contains('Sauce Labs Backpack')
      .should('be.visible');

  });

  it('should remove a product from the cart', () => {

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click();

    cy.get('.shopping_cart_link').click();

    cy.get('[data-test="remove-sauce-labs-backpack"]')
      .click();

    cy.get('.cart_item')
      .should('not.exist');

    cy.get('.shopping_cart_badge')
      .should('not.exist');

  });

});
