import { useSettings } from '../../hooks/useSettings'
import { useExercise } from '../../hooks/useExercise'
import { getTrainingSetById } from '../../lib/trainingSets'
import TrainingSetSelector from './TrainingSetSelector'
import ConfigPanel from './ConfigPanel'
import PlaybackControls from './PlaybackControls'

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

  const { state, start } = useExercise(characters, settings)

  const isPlaybackActive = state === 'playing'

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 p-8 pb-24">
        <h1 className="text-3xl font-bold mb-6">Practice Mode</h1>

        {state === 'complete' ? (
          <div className="max-w-2xl mx-auto text-center py-16">
            <h2 className="text-2xl font-bold text-text-primary mb-4">
              Exercise Complete!
            </h2>
            <p className="text-text-secondary">
              Review screen will be implemented in Task 5
            </p>
          </div>
        ) : (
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
        )}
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
