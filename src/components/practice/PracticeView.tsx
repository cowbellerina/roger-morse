import { useSettings } from '../../hooks/useSettings'
import { getTrainingSetById } from '../../lib/trainingSets'
import TrainingSetSelector from './TrainingSetSelector'
import ConfigPanel from './ConfigPanel'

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
  const hasCharacters = (selectedSet?.characters.length ?? 0) > 0

  const handleStart = (): void => {
    console.log('Exercise Configuration:', {
      trainingSet: selectedSet?.name,
      characters: selectedSet?.characters,
      settings,
    })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 p-8 pb-24">
        <h1 className="text-3xl font-bold mb-6">Practice Mode</h1>

        <div className="max-w-2xl space-y-8">
          <TrainingSetSelector
            selectedSetId={settings.trainingSetId}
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

      <div className="fixed bottom-0 left-0 right-0 bg-bg-secondary border-t border-border p-4">
        <div className="max-w-2xl mx-auto px-4">
          <button
            onClick={handleStart}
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
        </div>
      </div>
    </div>
  )
}

export default PracticeView
