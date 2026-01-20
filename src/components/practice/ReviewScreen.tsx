import { Exercise, Position } from '../../types'

interface ReviewScreenProps {
  exercise: Exercise;
  currentPosition: Position | null;
  isReplaying: boolean;
}

function ReviewScreen({
  exercise,
  currentPosition,
  isReplaying,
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
    <div className="bg-bg-secondary border border-border rounded-lg p-8"
         data-testid="review-screen">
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
  )
}

export default ReviewScreen
