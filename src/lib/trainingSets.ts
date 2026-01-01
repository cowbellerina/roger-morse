import { TrainingSet } from '../types'

const KOCH_ORDER = 'K M R S U A P T L O W I . N J E F 0 Y V , G 5 / Q 9 Z H 3 8 B ? 4 2 7 C 1 D 6 X'.split(' ');

const FREQUENCY_ORDER = 'E T A O I N S R H L D C U M F P G W Y B V K X J Q Z'.split(' ');

function createCumulativeSets(
  baseId: string,
  baseName: string,
  order: string[],
  groupSizes: number[]
): TrainingSet[] {
  const sets: TrainingSet[] = [];
  let accumulated: string[] = [];

  groupSizes.forEach((size, index) => {
    const newChars = order.slice(accumulated.length, accumulated.length + size);
    accumulated = [...accumulated, ...newChars];
    sets.push({
      id: `${baseId}-${index + 1}`,
      name: `${baseName} ${index + 1}`,
      characters: [...accumulated],
    });
  });

  return sets;
}

const kochSets = createCumulativeSets(
  'koch',
  'Koch Method',
  KOCH_ORDER,
  [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]
);

const frequencySets = createCumulativeSets(
  'frequency',
  'Frequency',
  FREQUENCY_ORDER,
  [4, 4, 4, 4, 4, 6]
);

const patternSets: TrainingSet[] = [
  {
    id: 'pattern-all-dots',
    name: 'All Dots',
    characters: ['E', 'I', 'S', 'H'],
  },
  {
    id: 'pattern-all-dashes',
    name: 'All Dashes',
    characters: ['T', 'M', 'O'],
  },
  {
    id: 'pattern-simple-mix',
    name: 'Simple Mix',
    characters: ['A', 'N', 'D', 'U', 'W', 'G', 'K', 'R'],
  },
];

const basicSets: TrainingSet[] = [
  {
    id: 'basic-vowels',
    name: 'Vowels',
    characters: ['A', 'E', 'I', 'O', 'U'],
  },
  {
    id: 'basic-consonants',
    name: 'Consonants',
    characters: ['B', 'C', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'Q', 'R', 'S', 'T', 'V', 'W', 'X', 'Y', 'Z'],
  },
  {
    id: 'basic-numbers',
    name: 'Numbers',
    characters: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
  },
  {
    id: 'basic-punctuation',
    name: 'Punctuation',
    characters: ['.', ',', '?', '/', '=', '+', '-'],
  },
];

export const TRAINING_SETS: TrainingSet[] = [
  ...kochSets,
  ...frequencySets,
  ...patternSets,
  ...basicSets,
];

export function getTrainingSetById(id: string): TrainingSet | undefined {
  return TRAINING_SETS.find(set => set.id === id);
}
