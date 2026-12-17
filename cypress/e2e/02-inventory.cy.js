
describe('SauceDemo Inventory Smoke Tests', () => {

  beforeEach(() => {
    cy.visit('/');

    cy.get('[data-test="username"]')
      .type('standard_user');

    cy.get('[data-test="password"]')
      .type('secret_sauce');

    cy.get('[data-test="login-button"]')
      .click();

    cy.url().should('include', '/inventory.html');
  });

  it('should display the Products page', () => {

    cy.get('.title')
      .should('have.text', 'Products');

    cy.get('.inventory_list')
      .should('be.visible');

  });

  it('should display all six products', () => {

    cy.get('.inventory_item')
      .should('have.length', 6);

  });

  it('should display product names and prices', () => {

    cy.get('.inventory_item_name')
      .should('have.length', 6)
      .each(($product) => {
        cy.wrap($product).should('not.be.empty');
      });

    cy.get('.inventory_item_price')
      .should('have.length', 6)
      .each(($price) => {
        cy.wrap($price).should('contain', '$');
      });

  });

  it('should open product details when a product is selected', () => {

    cy.get('.inventory_item_name')
      .first()
      .click();

    cy.url().should('include', '/inventory-item.html');

    cy.get('.inventory_details')
      .should('be.visible');

    cy.get('.inventory_details_name')
      .should('be.visible');

  });

});
