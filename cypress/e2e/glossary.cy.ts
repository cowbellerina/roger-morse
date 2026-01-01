describe('Alphabet Glossary', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.findByTestId('tab-glossary').click()
  })

  it('flips card to show pattern and back to letter', () => {
    cy.findByTestId('glossary-character-card-a').as('cardA')

    cy.get('@cardA').should('contain', 'A')
    cy.get('@cardA').should('not.contain', '·−')

    cy.get('@cardA').click()

    cy.get('@cardA').should('not.contain', 'A')
    cy.get('@cardA').should('contain', '·−')

    cy.get('@cardA').click()

    cy.get('@cardA').should('contain', 'A')
    cy.get('@cardA').should('not.contain', '·−')
  })

  it('dims non-matching characters when filter is active', () => {
    cy.findByTestId('glossary-character-card-a').as('cardA')
    cy.findByTestId('glossary-character-card-b').as('cardB')
    cy.findByTestId('glossary-filter-basic-vowels').as('vowelsFilter')

    cy.get('@cardA').should('not.have.class', 'opacity-30')
    cy.get('@cardB').should('not.have.class', 'opacity-30')

    cy.get('@vowelsFilter').click()

    cy.get('@cardA').should('not.have.class', 'opacity-30')
    cy.get('@cardB').should('have.class', 'opacity-30')
  })

  it('does not flip dimmed characters when clicked', () => {
    cy.findByTestId('glossary-filter-basic-vowels').as('vowelsFilter')
    cy.findByTestId('glossary-character-card-b').as('cardB')

    cy.get('@vowelsFilter').click()

    cy.get('@cardB').should('have.class', 'opacity-30')
    cy.get('@cardB').should('contain', 'B')

    cy.get('@cardB').click({ force: true })

    cy.get('@cardB').should('contain', 'B')
  })

  it('combines filters with union logic', () => {
    cy.findByTestId('glossary-filter-basic-vowels').as('vowelsFilter')
    cy.findByTestId('glossary-filter-basic-numbers').as('numbersFilter')
    cy.findByTestId('glossary-character-card-a').as('cardA')
    cy.findByTestId('glossary-character-card-5').as('card5')
    cy.findByTestId('glossary-character-card-b').as('cardB')

    cy.get('@vowelsFilter').click()
    cy.get('@numbersFilter').click()

    cy.get('@cardA').should('not.have.class', 'opacity-30')
    cy.get('@card5').should('not.have.class', 'opacity-30')
    cy.get('@cardB').should('have.class', 'opacity-30')
  })

  it('enables all characters when no filters are active', () => {
    cy.findByTestId('glossary-character-card-a').as('cardA')
    cy.findByTestId('glossary-character-card-b').as('cardB')
    cy.findByTestId('glossary-character-card-5').as('card5')

    cy.get('@cardA').should('not.have.class', 'opacity-30')
    cy.get('@cardB').should('not.have.class', 'opacity-30')
    cy.get('@card5').should('not.have.class', 'opacity-30')
  })

  it('toggles filters on and off', () => {
    cy.findByTestId('glossary-filter-basic-vowels').as('vowelsFilter')
    cy.findByTestId('glossary-character-card-b').as('cardB')

    cy.get('@vowelsFilter').click()
    cy.get('@cardB').should('have.class', 'opacity-30')

    cy.get('@vowelsFilter').click()
    cy.get('@cardB').should('not.have.class', 'opacity-30')
  })
})
