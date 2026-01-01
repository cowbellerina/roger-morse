type ExerciseState = 'idle' | 'playing' | 'complete'

interface PlaybackControlsProps {
  state: ExerciseState;
  onStart: () => void;
  hasCharacters: boolean;
}

function PlaybackControls({ state, onStart, hasCharacters }: PlaybackControlsProps) {
  if (state === 'complete') {
    return null
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-bg-secondary border-t border-border p-4">
      <div className="max-w-2xl mx-auto px-4">
        {state === 'idle' && (
          <button
            onClick={onStart}
            disabled={!hasCharacters}
            data-testid="practice-start-button"
            className={`
              w-full py-3 px-6 rounded-md font-semibold transition-colors
              ${hasCharacters
                ? 'bg-accent hover:bg-accent-hover text-bg-primary cursor-pointer'
                : 'bg-bg-tertiary text-text-tertiary cursor-not-allowed'
              }
            `}
          >
            Start Exercise
          </button>
        )}
        {state === 'playing' && (
          <div
            data-testid="practice-playing-indicator"
            className="w-full py-3 px-6 text-center text-text-secondary font-semibold"
          >
            Playing...
          </div>
        )}
      </div>
    </div>
  )
}

export default PlaybackControls
