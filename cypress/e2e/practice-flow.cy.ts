describe('Practice Mode Playback', () => {
  beforeEach(() => {
    cy.visit('/')
    localStorage.clear()
  })

  const startExercise = () => {
    cy.findByTestId('practice-num-groups-slider').invoke('val', 1).trigger('input').trigger('change')
    cy.findByTestId('practice-chars-per-group-slider').invoke('val', 1).trigger('input').trigger('change')
    cy.findByTestId('practice-start-button').click()
  }
})
