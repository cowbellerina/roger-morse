import { SpacingLevel } from '../../types'
import { getMorsePattern } from '../../lib/morse'

interface ConfigPanelProps {
  wpm: number;
  characterSpacing: SpacingLevel;
  groupSpacing: SpacingLevel;
  charactersPerGroup: number;
  numberOfGroups: number;
  prefix: string;
  suffix: string;
  disabled?: boolean;
  onWpmChange: (wpm: number) => void;
  onCharacterSpacingChange: (spacing: SpacingLevel) => void;
  onGroupSpacingChange: (spacing: SpacingLevel) => void;
  onCharactersPerGroupChange: (count: number) => void;
  onNumberOfGroupsChange: (count: number) => void;
  onPrefixChange: (prefix: string) => void;
  onSuffixChange: (suffix: string) => void;
}

const SPACING_OPTIONS: SpacingLevel[] = ['Tight', 'Normal', 'Relaxed', 'Very Relaxed']

function filterValidMorseChars(input: string): string {
  return input
    .toUpperCase()
    .split('')
    .filter(char => getMorsePattern(char) !== undefined)
    .join('')
}

function ConfigPanel({
  wpm,
  characterSpacing,
  groupSpacing,
  charactersPerGroup,
  numberOfGroups,
  prefix,
  suffix,
  disabled = false,
  onWpmChange,
  onCharacterSpacingChange,
  onGroupSpacingChange,
  onCharactersPerGroupChange,
  onNumberOfGroupsChange,
  onPrefixChange,
  onSuffixChange,
}: ConfigPanelProps) {
  const handlePrefixChange = (value: string): void => {
    const filtered = filterValidMorseChars(value).slice(0, 5)
    onPrefixChange(filtered)
  }

  const handleSuffixChange = (value: string): void => {
    const filtered = filterValidMorseChars(value).slice(0, 5)
    onSuffixChange(filtered)
  }

  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="wpm" className="block text-sm font-semibold text-text-secondary mb-2">
          Character Speed: {wpm} WPM
        </label>
        <input
          type="range"
          id="wpm"
          min="6"
          max="20"
          value={wpm}
          onInput={(e) => onWpmChange(Number((e.target as HTMLInputElement).value))}
          disabled={disabled}
          data-testid="practice-wpm-slider"
          className="w-full h-2 bg-bg-tertiary rounded-lg appearance-none cursor-pointer accent-accent disabled:opacity-50 disabled:cursor-not-allowed"
        />
      </div>

      <div>
        <label htmlFor="character-spacing" className="block text-sm font-semibold text-text-secondary mb-2">
          Character Spacing
        </label>
        <select
          id="character-spacing"
          value={characterSpacing}
          onChange={(e) => onCharacterSpacingChange(e.target.value as SpacingLevel)}
          disabled={disabled}
          data-testid="practice-character-spacing"
          className="w-full px-3 py-2 bg-bg-secondary border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-accent disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {SPACING_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="group-spacing" className="block text-sm font-semibold text-text-secondary mb-2">
          Group Spacing
        </label>
        <select
          id="group-spacing"
          value={groupSpacing}
          onChange={(e) => onGroupSpacingChange(e.target.value as SpacingLevel)}
          disabled={disabled}
          data-testid="practice-group-spacing"
          className="w-full px-3 py-2 bg-bg-secondary border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-accent disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {SPACING_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="chars-per-group" className="block text-sm font-semibold text-text-secondary mb-2">
          Characters per Group: {charactersPerGroup}
        </label>
        <input
          type="range"
          id="chars-per-group"
          min="1"
          max="10"
          value={charactersPerGroup}
          onInput={(e) => onCharactersPerGroupChange(Number((e.target as HTMLInputElement).value))}
          disabled={disabled}
          data-testid="practice-chars-per-group-slider"
          className="w-full h-2 bg-bg-tertiary rounded-lg appearance-none cursor-pointer accent-accent disabled:opacity-50 disabled:cursor-not-allowed"
        />
      </div>

      <div>
        <label htmlFor="num-groups" className="block text-sm font-semibold text-text-secondary mb-2">
          Number of Groups: {numberOfGroups}
        </label>
        <input
          type="range"
          id="num-groups"
          min="1"
          max="50"
          value={numberOfGroups}
          onInput={(e) => onNumberOfGroupsChange(Number((e.target as HTMLInputElement).value))}
          disabled={disabled}
          data-testid="practice-num-groups-slider"
          className="w-full h-2 bg-bg-tertiary rounded-lg appearance-none cursor-pointer accent-accent disabled:opacity-50 disabled:cursor-not-allowed"
        />
      </div>

      <div>
        <label htmlFor="prefix" className="block text-sm font-semibold text-text-secondary mb-2">
          Prefix (optional) - {prefix.length}/5
        </label>
        <input
          type="text"
          id="prefix"
          value={prefix}
          onChange={(e) => handlePrefixChange(e.target.value)}
          placeholder="e.g. ==="
          disabled={disabled}
          data-testid="practice-prefix-input"
          className="w-full px-3 py-2 bg-bg-secondary border border-border rounded-md text-text-primary placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent disabled:opacity-50 disabled:cursor-not-allowed"
        />
      </div>

      <div>
        <label htmlFor="suffix" className="block text-sm font-semibold text-text-secondary mb-2">
          Suffix (optional) - {suffix.length}/5
        </label>
        <input
          type="text"
          id="suffix"
          value={suffix}
          onChange={(e) => handleSuffixChange(e.target.value)}
          placeholder="e.g. +"
          disabled={disabled}
          data-testid="practice-suffix-input"
          className="w-full px-3 py-2 bg-bg-secondary border border-border rounded-md text-text-primary placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent disabled:opacity-50 disabled:cursor-not-allowed"
        />
      </div>
    </div>
  )
}

export default ConfigPanel
