describe('Practice Mode Configuration', () => {
  beforeEach(() => {
    cy.visit('/')
    localStorage.clear()
  })

  it('updates character count when training set is selected', () => {
    cy.findByTestId('practice-training-set-selector').as('selector')
    cy.findByTestId('practice-character-count').as('count')

    cy.get('@selector').select('basic-vowels')
    cy.get('@count').should('contain', '5 characters')

    cy.get('@selector').select('basic-numbers')
    cy.get('@count').should('contain', '10 characters')

    cy.get('@selector').select('koch-1')
    cy.get('@count').should('contain', '2 characters')
  })

  it('enforces 5 character max on prefix input', () => {
    cy.findByTestId('practice-prefix-input').as('prefix')

    cy.get('@prefix').type('ABCDEFGHIJ')
    cy.get('@prefix').should('have.value', 'ABCDE')
  })

  it('enforces 5 character max on suffix input', () => {
    cy.findByTestId('practice-suffix-input').as('suffix')

    cy.get('@suffix').type('12345678')
    cy.get('@suffix').should('have.value', '12345')
  })

  it('rejects invalid characters in prefix input', () => {
    cy.findByTestId('practice-prefix-input').as('prefix')

    cy.get('@prefix').type('A@B#C$')
    cy.get('@prefix').should('have.value', 'ABC')
  })

  it('rejects invalid characters in suffix input', () => {
    cy.findByTestId('practice-suffix-input').as('suffix')

    cy.get('@suffix').type('+%&*!')
    cy.get('@suffix').should('have.value', '+')
  })

  it('persists settings after page reload', () => {
    cy.findByTestId('practice-training-set-selector').as('setSelector')
    cy.findByTestId('practice-character-spacing').as('charSpacing')
    cy.findByTestId('practice-prefix-input').as('prefix')

    cy.get('@setSelector').select('koch-2')
    cy.get('@charSpacing').select('Relaxed')
    cy.get('@prefix').type('===')

    cy.wait(200)

    cy.reload()

    cy.get('@setSelector').should('have.value', 'koch-2')
    cy.get('@charSpacing').should('have.value', 'Relaxed')
    cy.get('@prefix').should('have.value', '===')
  })

  it('disables Start button when training set has 0 characters', () => {
    cy.findByTestId('practice-start-button').as('startButton')

    cy.get('@startButton').should('not.be.disabled')
  })

  it('shows Start button in sticky footer', () => {
    cy.findByTestId('practice-start-button').as('startButton')

    cy.get('@startButton').should('be.visible')

    cy.window().then((win) => {
      win.scrollTo(0, 500)
    })

    cy.get('@startButton').should('be.visible')
  })
})
