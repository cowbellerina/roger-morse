import { describe, it, expect } from 'vitest'
import { TRAINING_SETS, getTrainingSetById } from './trainingSets'

describe('Koch sets', () => {
  it('should be cumulative', () => {
    const kochSets = TRAINING_SETS.filter(set => set.id.startsWith('koch-'));

    for (let i = 1; i < kochSets.length; i++) {
      const prevSet = kochSets[i - 1];
      const currentSet = kochSets[i];

      prevSet.characters.forEach(char => {
        expect(currentSet.characters).toContain(char);
      });
    }
  });

  it('should start with K and M', () => {
    const koch1 = getTrainingSetById('koch-1');
    expect(koch1?.characters).toEqual(['K', 'M']);
  });
});

describe('Frequency sets', () => {
  it('should be cumulative', () => {
    const frequencySets = TRAINING_SETS.filter(set => set.id.startsWith('frequency-'));

    for (let i = 1; i < frequencySets.length; i++) {
      const prevSet = frequencySets[i - 1];
      const currentSet = frequencySets[i];

      prevSet.characters.forEach(char => {
        expect(currentSet.characters).toContain(char);
      });
    }
  });
});
