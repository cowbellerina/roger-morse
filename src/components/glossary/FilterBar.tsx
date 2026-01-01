import { TRAINING_SETS } from '../../lib/trainingSets'

interface FilterBarProps {
  activeFilters: Set<string>;
  onFilterToggle: (filterId: string) => void;
}

const BASIC_FILTERS = [
  { id: 'basic-vowels', label: 'Vowels' },
  { id: 'basic-consonants', label: 'Consonants' },
  { id: 'basic-numbers', label: 'Numbers' },
  { id: 'basic-punctuation', label: 'Punctuation' },
];

const TRAINING_SET_FILTERS = TRAINING_SETS.filter(
  set => set.id.startsWith('koch-') ||
         set.id.startsWith('frequency-') ||
         set.id.startsWith('pattern-')
).slice(0, 10);

function FilterBar({ activeFilters, onFilterToggle }: FilterBarProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-text-secondary mb-3">Basic Filters</h3>
        <div className="flex flex-wrap gap-4">
          {BASIC_FILTERS.map(filter => (
            <label
              key={filter.id}
              className="flex items-center gap-2 cursor-pointer"
              data-testid={`glossary-filter-${filter.id}`}
            >
              <input
                type="checkbox"
                checked={activeFilters.has(filter.id)}
                onChange={() => onFilterToggle(filter.id)}
                className="w-4 h-4 rounded border-border bg-bg-secondary text-accent focus:ring-accent focus:ring-offset-0"
              />
              <span className="text-sm text-text-primary">{filter.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-text-secondary mb-3">Training Sets</h3>
        <div className="flex flex-wrap gap-4">
          {TRAINING_SET_FILTERS.map(filter => (
            <label
              key={filter.id}
              className="flex items-center gap-2 cursor-pointer"
              data-testid={`glossary-filter-${filter.id}`}
            >
              <input
                type="checkbox"
                checked={activeFilters.has(filter.id)}
                onChange={() => onFilterToggle(filter.id)}
                className="w-4 h-4 rounded border-border bg-bg-secondary text-accent focus:ring-accent focus:ring-offset-0"
              />
              <span className="text-sm text-text-primary">{filter.name}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FilterBar;
