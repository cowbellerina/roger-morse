describe('Practice Mode Playback', () => {
  beforeEach(() => {
    cy.visit('/')
    localStorage.clear()
  })

  const startExercise = () => {
    cy.findByTestId('practice-num-groups-slider').invoke('val', 1).trigger('input').trigger('change')
    cy.findByTestId('practice-chars-per-group-slider').invoke('val', 1).trigger('input').trigger('change')
    cy.findByTestId('practice-start-button').click()
    cy.contains('Exercise Complete!', { timeout: 10000 }).should('be.visible')
  }

  it('shows review screen after exercise completes', () => {
    startExercise()

    cy.findByTestId('review-back-button').should('be.visible')
    cy.findByTestId('review-replay-button').should('be.visible')
    cy.findByTestId('review-start-new-button').should('be.visible')
  })

  it('navigates between review and config screens', () => {
    startExercise()

    cy.findByTestId('review-back-button').click()
    cy.contains('Practice Mode').should('be.visible')
    cy.findByTestId('practice-start-button').should('be.visible')
    cy.contains('Exercise Complete!').should('not.exist')
  })

  it('replays and generates new exercises', () => {
    startExercise()

    cy.findByTestId('review-replay-button').should('have.text', 'Replay').and('not.be.disabled')
    cy.findByTestId('review-replay-button').click()
    cy.findByTestId('review-replay-button').should('have.text', 'Replaying...')

    cy.contains('Exercise Complete!', { timeout: 10000 }).should('be.visible')
    cy.findByTestId('review-replay-button').should('have.text', 'Replay').and('not.be.disabled')

    cy.findByTestId('review-start-new-button').click()
    cy.contains('Exercise Complete!', { timeout: 10000 }).should('be.visible')
    cy.findByTestId('review-replay-button').should('have.text', 'Replay').and('not.be.disabled')
  })
})
