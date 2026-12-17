
describe('SauceDemo Full Purchase Flow', () => {

  it('should complete the entire purchase successfully', () => {

    // 1. Visit SauceDemo
    cy.visit('/');

    // 2. Login
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.url().should('include', '/inventory.html');

    // 3. Add product to cart
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click();

    cy.get('.shopping_cart_badge')
      .should('have.text', '1');

    // 4. Open cart
    cy.get('.shopping_cart_link').click();

    cy.get('.cart_item')
      .should('have.length', 1);

    // 5. Start checkout
    cy.get('[data-test="checkout"]').click();

    cy.url().should('include', '/checkout-step-one.html');

    // 6. Enter customer information
    cy.get('[data-test="firstName"]').type('John');
    cy.get('[data-test="lastName"]').type('Doe');
    cy.get('[data-test="postalCode"]').type('10001');

    cy.get('[data-test="continue"]').click();

    // 7. Verify order overview
    cy.url().should('include', '/checkout-step-two.html');

    cy.get('.cart_item')
      .should('have.length', 1);

    cy.get('.summary_total_label')
      .should('be.visible');

    // 8. Finish purchase
    cy.get('[data-test="finish"]').click();

    // 9. Verify successful order
    cy.url().should('include', '/checkout-complete.html');

    cy.get('.complete-header')
      .should('have.text', 'Thank you for your order!');

  });

});
