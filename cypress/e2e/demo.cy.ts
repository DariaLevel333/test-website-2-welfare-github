it('should have the right text in the headline', () => {
  cy.once('uncaught:exception', () => false);

  cy.visit('/');

  cy.get('.text-center h1[data-scrollax]').contains(
    'Doing Nothing is Not An Option of Our Life'
  );
});
