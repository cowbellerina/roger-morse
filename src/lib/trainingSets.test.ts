import { describe, it, expect } from 'vitest'
import { TRAINING_SETS, getTrainingSetById } from './trainingSets'

describe('Training sets', () => {
  it('should export an array of training sets', () => {
    expect(Array.isArray(TRAINING_SETS)).toBe(true);
    expect(TRAINING_SETS.length).toBeGreaterThan(0);
  });

  it('should have valid structure for each set', () => {
    TRAINING_SETS.forEach(set => {
      expect(set.id).toBeDefined();
      expect(typeof set.id).toBe('string');
      expect(set.name).toBeDefined();
      expect(typeof set.name).toBe('string');
      expect(Array.isArray(set.characters)).toBe(true);
      expect(set.characters.length).toBeGreaterThan(0);
    });
  });
});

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
    expect(koch1).toBeDefined();
    expect(koch1!.characters).toEqual(['K', 'M']);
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

describe('Basic category sets', () => {
  it('should have vowels set with A E I O U', () => {
    const vowels = getTrainingSetById('basic-vowels');
    expect(vowels).toBeDefined();
    expect(vowels!.characters.sort()).toEqual(['A', 'E', 'I', 'O', 'U'].sort());
  });

  it('should have consonants set', () => {
    const consonants = getTrainingSetById('basic-consonants');
    expect(consonants).toBeDefined();
    expect(consonants!.characters.length).toBe(21);
    expect(consonants!.characters).toContain('B');
    expect(consonants!.characters).toContain('Z');
  });

  it('should have numbers set with 0-9', () => {
    const numbers = getTrainingSetById('basic-numbers');
    expect(numbers).toBeDefined();
    expect(numbers!.characters.length).toBe(10);
    expect(numbers!.characters).toContain('0');
    expect(numbers!.characters).toContain('9');
  });

  it('should have punctuation set', () => {
    const punctuation = getTrainingSetById('basic-punctuation');
    expect(punctuation).toBeDefined();
    expect(punctuation!.characters).toContain('.');
    expect(punctuation!.characters).toContain(',');
    expect(punctuation!.characters).toContain('?');
  });
});

describe('getTrainingSetById', () => {
  it('should return set for valid id', () => {
    const set = getTrainingSetById('basic-vowels');
    expect(set).toBeDefined();
    expect(set!.id).toBe('basic-vowels');
  });

  it('should return undefined for invalid id', () => {
    const set = getTrainingSetById('invalid-id');
    expect(set).toBeUndefined();
  });
});
