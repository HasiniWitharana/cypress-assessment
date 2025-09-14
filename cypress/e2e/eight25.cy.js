describe('Eight25Media Website Tests', () => {
  
  // 1. Homepage Test
  it('Visits homepage and checks title', () => {
    cy.visit('https://www.eight25media.com/')
    cy.title().should('include', 'eight25')
  })

  // 2. Navigation Test
  it('Navigates to Work page and verifies content', () => {
    cy.visit('https://www.eight25media.com/')
    cy.contains('Work').click()
    cy.url().should('include', '/eight25-work')
    cy.contains('Our Work').should('be.visible')
  })

  // 3. Form Interaction
  it('Fills the contact form with sample data', () => {
    cy.visit('https://www.eight25media.com/lets-talk/')
    
    cy.get('input[name="your-name"]').type('Test User')
    cy.get('input[name="your-email"]').type('testuser@example.com')
    cy.get('textarea[name="your-message"]').type('This is a test message')

    // Assertions to verify fields contain correct values
    cy.get('input[name="your-name"]').should('have.value', 'Test User')
    cy.get('input[name="your-email"]').should('have.value', 'testuser@example.com')
    cy.get('textarea[name="your-message"]').should('have.value', 'This is a test message')
  })

  // 4. Responsive Check (Bonus)
  it('Checks mobile view for hamburger menu', () => {
    cy.viewport(375, 667)  // iPhone 6/7/8 dimensions
    cy.visit('https://www.eight25media.com/')
    cy.get('.navbar-toggler').should('be.visible') // hamburger icon
  })
})
