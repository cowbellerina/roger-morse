import { TRAINING_SETS, getTrainingSetById } from '../../lib/trainingSets'

interface TrainingSetSelectorProps {
  selectedSetId: string;
  disabled?: boolean;
  onSelect: (setId: string) => void;
}

function TrainingSetSelector({ selectedSetId, disabled = false, onSelect }: TrainingSetSelectorProps) {
  const selectedSet = getTrainingSetById(selectedSetId)
  const characterCount = selectedSet?.characters.length ?? 0

  return (
    <div className="space-y-2">
      <label htmlFor="training-set" className="block text-sm font-semibold text-text-secondary">
        Training Set
      </label>
      <div className="flex items-center gap-4">
        <select
          id="training-set"
          value={selectedSetId}
          onChange={(e) => onSelect(e.target.value)}
          disabled={disabled}
          data-testid="practice-training-set-selector"
          className="flex-1 px-3 py-2 bg-bg-secondary border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-accent disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {TRAINING_SETS.map((set) => (
            <option key={set.id} value={set.id}>
              {set.name}
            </option>
          ))}
        </select>
        <span
          className="text-sm text-text-tertiary whitespace-nowrap"
          data-testid="practice-character-count"
        >
          {characterCount} {characterCount === 1 ? 'character' : 'characters'}
        </span>
      </div>
    </div>
  )
}

export default TrainingSetSelector
