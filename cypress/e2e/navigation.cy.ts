describe('Navigation', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('loads with Practice tab active by default', () => {
    cy.findByTestId('tab-practice').should('have.attr', 'aria-selected', 'true')
    cy.findByTestId('tab-glossary').should('have.attr', 'aria-selected', 'false')

    cy.findByTestId('practice-start-button').should('be.visible')
  })

  it('switches to Glossary view when Glossary tab clicked', () => {
    cy.findByTestId('tab-glossary').click()

    cy.findByTestId('tab-glossary').should('have.attr', 'aria-selected', 'true')
    cy.findByTestId('tab-practice').should('have.attr', 'aria-selected', 'false')

    cy.findByTestId('glossary-grid').should('be.visible')
  })

  it('switches back to Practice view when Practice tab clicked', () => {
    cy.findByTestId('tab-glossary').click()
    cy.findByTestId('glossary-grid').should('be.visible')

    cy.findByTestId('tab-practice').click()

    cy.findByTestId('tab-practice').should('have.attr', 'aria-selected', 'true')
    cy.findByTestId('tab-glossary').should('have.attr', 'aria-selected', 'false')

    cy.findByTestId('practice-start-button').should('be.visible')
  })

  it('maintains visual distinction between active and inactive tabs', () => {
    cy.findByTestId('tab-practice').within(() => {
      cy.get('.bg-accent').should('exist')
    })

    cy.findByTestId('tab-glossary').within(() => {
      cy.get('.bg-accent').should('not.exist')
    })

    cy.findByTestId('tab-glossary').click()

    cy.findByTestId('tab-glossary').within(() => {
      cy.get('.bg-accent').should('exist')
    })

    cy.findByTestId('tab-practice').within(() => {
      cy.get('.bg-accent').should('not.exist')
    })
  })

  it('stops audio playback when navigating away from Practice tab', () => {
    cy.findByTestId('practice-start-button').click()

    cy.findByTestId('practice-view').should('have.attr', 'data-playback-state', 'playing')

    cy.findByTestId('tab-glossary').click()

    cy.findByTestId('glossary-grid').should('be.visible')

    cy.findByTestId('practice-view').should('not.exist')
  })
})
