import { Exercise, Position } from '../../types'

interface ReviewScreenProps {
  exercise: Exercise;
  currentPosition: Position | null;
  isReplaying: boolean;
  onReplay: () => void;
  onStartNew: () => void;
  onBack: () => void;
}

function ReviewScreen({
  exercise,
  currentPosition,
  isReplaying,
  onReplay,
  onStartNew,
  onBack,
}: ReviewScreenProps) {
  const isCharacterPlayed = (groupIdx: number, charIdx: number): boolean => {
    if (!isReplaying || !currentPosition) {
      return true
    }

    if (groupIdx < currentPosition.groupIndex) {
      return true
    }

    if (groupIdx === currentPosition.groupIndex && charIdx <= currentPosition.charIndex) {
      return true
    }

    return false
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 p-8 pb-24">
        <h2 className="text-2xl font-bold text-text-primary mb-8 text-center">
          Exercise Complete!
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="bg-bg-secondary border border-border rounded-lg p-8">
            <div className="font-mono text-2xl text-text-primary leading-relaxed text-center">
              {exercise.groups.map((group, groupIdx) => (
                <span key={groupIdx}>
                  {group.map((char, charIdx) => (
                    <span
                      key={`${groupIdx}-${charIdx}`}
                      className={`
                        transition-opacity duration-150
                        ${isCharacterPlayed(groupIdx, charIdx) ? 'opacity-100' : 'opacity-50'}
                      `}
                    >
                      {char}
                    </span>
                  ))}
                  {groupIdx < exercise.groups.length - 1 && '  '}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-bg-secondary border-t border-border p-4">
        <div className="max-w-4xl mx-auto px-4 flex gap-4">
          <button
            onClick={onBack}
            data-testid="review-back-button"
            className="flex-1 py-3 px-6 rounded-md font-semibold transition-colors bg-bg-tertiary hover:bg-bg-primary text-text-primary border border-border"
          >
            Back to Settings
          </button>
          <button
            onClick={onReplay}
            disabled={isReplaying}
            data-testid="review-replay-button"
            className={`
              flex-1 py-3 px-6 rounded-md font-semibold transition-colors
              ${isReplaying
                ? 'bg-bg-tertiary text-text-tertiary cursor-not-allowed'
                : 'bg-bg-tertiary hover:bg-bg-primary text-text-primary border border-accent'
              }
            `}
          >
            {isReplaying ? 'Replaying...' : 'Replay'}
          </button>
          <button
            onClick={onStartNew}
            disabled={isReplaying}
            data-testid="review-start-new-button"
            className={`
              flex-1 py-3 px-6 rounded-md font-semibold transition-colors
              ${isReplaying
                ? 'bg-bg-tertiary text-text-tertiary cursor-not-allowed'
                : 'bg-accent hover:bg-accent-hover text-bg-primary'
              }
            `}
          >
            Start New
          </button>
        </div>
      </div>
    </div>
  )
}

export default ReviewScreen
