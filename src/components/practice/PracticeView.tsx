import { useSettings } from '../../hooks/useSettings'
import { useExercise } from '../../hooks/useExercise'
import { getTrainingSetById } from '../../lib/trainingSets'
import TrainingSetSelector from './TrainingSetSelector'
import ConfigPanel from './ConfigPanel'
import ReviewScreen from './ReviewScreen'

function PracticeView() {
  const {
    settings,
    updateTrainingSet,
    updateWpm,
    updateCharacterSpacing,
    updateGroupSpacing,
    updateCharactersPerGroup,
    updateNumberOfGroups,
    updatePrefix,
    updateSuffix,
    updateShowExerciseDuringPlayback,
  } = useSettings()

  const selectedSet = getTrainingSetById(settings.trainingSetId)
  const characters = selectedSet?.characters ?? []
  const hasCharacters = characters.length > 0

  const { state, exercise, currentPosition, isReplayMode, isPaused, start, replay, startNew, togglePause } = useExercise(characters, settings)

  return (
    <div className="flex gap-8" data-testid="practice-view" data-playback-state={state}>
      <div className="flex-[2] space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-text-secondary">Show exercise during playback</span>
          <label className="relative inline-block w-11 h-6 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.showExerciseDuringPlayback}
              onChange={(e) => updateShowExerciseDuringPlayback(e.target.checked)}
              data-testid="practice-show-exercise-checkbox"
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-bg-tertiary rounded-full peer peer-checked:bg-accent transition-colors"></div>
            <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-text-primary rounded-full transition-transform peer-checked:translate-x-5"></div>
          </label>
        </div>

        {(state === 'complete' ||
          (state === 'playing' && isReplayMode) ||
          (state === 'playing' && settings.showExerciseDuringPlayback)) && exercise && (
          <ReviewScreen
            exercise={exercise}
            currentPosition={currentPosition}
            isReplaying={state === 'playing'}
          />
        )}
      </div>

      <div className="flex-[1] space-y-6">
        <TrainingSetSelector
          selectedSetId={settings.trainingSetId}
          disabled={state === 'playing'}
          onSelect={updateTrainingSet}
        />

        <ConfigPanel
          wpm={settings.wpm}
          characterSpacing={settings.characterSpacing}
          groupSpacing={settings.groupSpacing}
          charactersPerGroup={settings.charactersPerGroup}
          numberOfGroups={settings.numberOfGroups}
          prefix={settings.prefix}
          suffix={settings.suffix}
          disabled={state === 'playing'}
          onWpmChange={updateWpm}
          onCharacterSpacingChange={updateCharacterSpacing}
          onGroupSpacingChange={updateGroupSpacing}
          onCharactersPerGroupChange={updateCharactersPerGroup}
          onNumberOfGroupsChange={updateNumberOfGroups}
          onPrefixChange={updatePrefix}
          onSuffixChange={updateSuffix}
        />

        <button
          onClick={state === 'idle' ? start : startNew}
          disabled={!hasCharacters || state === 'playing'}
          data-testid="practice-start-button"
          className="w-full py-3 px-6 rounded-md font-semibold transition-colors bg-accent text-bg-primary cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-accent enabled:hover:bg-accent-hover"
        >
          {state === 'idle' ? 'Start' : 'Start New'}
        </button>

        {state === 'playing' && (
          <button
            onClick={togglePause}
            data-testid={isReplayMode ? 'review-replay-button' : 'practice-pause-button'}
            className="w-full py-2 px-4 rounded-md text-sm transition-colors text-text-secondary hover:text-text-primary cursor-pointer"
          >
            {isPaused ? '▶ Resume' : '⏸ Pause'}
          </button>
        )}

        {state === 'complete' && exercise && (
          <button
            onClick={replay}
            data-testid="review-replay-button"
            className="w-full py-2 px-4 rounded-md text-sm transition-colors text-text-secondary hover:text-text-primary cursor-pointer"
          >
            ↻ Replay
          </button>
        )}
      </div>
    </div>
  )
}

export default PracticeView
