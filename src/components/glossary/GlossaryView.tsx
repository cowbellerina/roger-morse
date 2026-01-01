import { useState, useMemo } from 'react'
import { MORSE_CODE } from '../../lib/morse'
import { getTrainingSetById } from '../../lib/trainingSets'
import FilterBar from './FilterBar'
import CharacterGrid from './CharacterGrid'

const ALL_CHARACTERS = Object.keys(MORSE_CODE);

function GlossaryView() {
  const [activeFilters, setActiveFilters] = useState<Set<string>>(new Set());

  const handleFilterToggle = (filterId: string): void => {
    const newFilters = new Set(activeFilters);
    if (newFilters.has(filterId)) {
      newFilters.delete(filterId);
    } else {
      newFilters.add(filterId);
    }
    setActiveFilters(newFilters);
  };

  const disabledCharacters = useMemo(() => {
    if (activeFilters.size === 0) {
      return new Set<string>();
    }

    const enabledChars = new Set<string>();

    activeFilters.forEach(filterId => {
      const trainingSet = getTrainingSetById(filterId);
      if (trainingSet) {
        trainingSet.characters.forEach(char => enabledChars.add(char));
      }
    });

    const disabled = new Set<string>();
    ALL_CHARACTERS.forEach(char => {
      if (!enabledChars.has(char)) {
        disabled.add(char);
      }
    });

    return disabled;
  }, [activeFilters]);

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6">Morse Code Glossary</h1>

      <div className="mb-8">
        <FilterBar
          activeFilters={activeFilters}
          onFilterToggle={handleFilterToggle}
        />
      </div>

      <CharacterGrid disabledCharacters={disabledCharacters} />
    </div>
  );
}

export default GlossaryView;
