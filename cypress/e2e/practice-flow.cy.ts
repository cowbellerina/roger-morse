describe('Practice Mode Playback', () => {
  beforeEach(() => {
    cy.visit('/')
    localStorage.clear()
  })

  it('transitions to playing state when Start is clicked', () => {
    cy.findByTestId('practice-start-button').as('startButton')
    cy.findByTestId('practice-playing-indicator').should('not.exist')

    cy.get('@startButton').click()

    cy.findByTestId('practice-playing-indicator').should('be.visible')
    cy.get('@startButton').should('not.exist')
  })

  it('completes exercise and shows completion message', () => {
    cy.findByTestId('practice-num-groups-slider').as('numGroups')
    cy.findByTestId('practice-chars-per-group-slider').as('charsPerGroup')
    cy.findByTestId('practice-start-button').as('startButton')

    cy.get('@numGroups').invoke('val', 1).trigger('change')
    cy.get('@charsPerGroup').invoke('val', 1).trigger('change')

    cy.get('@startButton').click()

    cy.contains('Exercise Complete!', { timeout: 60000 }).should('be.visible')
  })

  it('disables configuration controls during playback', () => {
    cy.findByTestId('practice-training-set-selector').as('trainingSet')
    cy.findByTestId('practice-wpm-slider').as('wpm')
    cy.findByTestId('practice-start-button').as('startButton')

    cy.get('@trainingSet').should('not.be.disabled')
    cy.get('@wpm').should('not.be.disabled')

    cy.get('@startButton').click()

    cy.get('@trainingSet').should('be.disabled')
    cy.get('@wpm').should('be.disabled')
  })
})
