import { useSettings } from '../../hooks/useSettings'
import { useExercise } from '../../hooks/useExercise'
import { getTrainingSetById } from '../../lib/trainingSets'
import TrainingSetSelector from './TrainingSetSelector'
import ConfigPanel from './ConfigPanel'
import PlaybackControls from './PlaybackControls'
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
  } = useSettings()

  const selectedSet = getTrainingSetById(settings.trainingSetId)
  const characters = selectedSet?.characters ?? []
  const hasCharacters = characters.length > 0

  const { state, exercise, currentPosition, isReplayMode, start, replay, startNew, back } = useExercise(characters, settings)

  const isPlaybackActive = state === 'playing'
  const showReview = state === 'complete' || (state === 'playing' && isReplayMode)

  if (showReview && exercise) {
    const isReplaying = state === 'playing'
    return (
      <ReviewScreen
        exercise={exercise}
        currentPosition={currentPosition}
        isReplaying={isReplaying}
        onReplay={replay}
        onStartNew={startNew}
        onBack={back}
      />
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 p-8 pb-24">
        <h1 className="text-3xl font-bold mb-6">Practice Mode</h1>

        <div className="max-w-2xl space-y-8">
          <TrainingSetSelector
            selectedSetId={settings.trainingSetId}
            disabled={isPlaybackActive}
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
            disabled={isPlaybackActive}
            onWpmChange={updateWpm}
            onCharacterSpacingChange={updateCharacterSpacing}
            onGroupSpacingChange={updateGroupSpacing}
            onCharactersPerGroupChange={updateCharactersPerGroup}
            onNumberOfGroupsChange={updateNumberOfGroups}
            onPrefixChange={updatePrefix}
            onSuffixChange={updateSuffix}
          />
        </div>
      </div>

      <PlaybackControls
        state={state}
        onStart={start}
        hasCharacters={hasCharacters}
      />
    </div>
  )
}

export default PracticeView
