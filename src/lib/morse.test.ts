import { describe, it, expect } from 'vitest'
import { MORSE_CODE, getMorsePattern } from './morse'

describe('Morse code mappings', () => {
  it('should have patterns for all letters A-Z', () => {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    letters.forEach(letter => {
      expect(MORSE_CODE[letter]).toBeDefined();
      expect(MORSE_CODE[letter].length).toBeGreaterThan(0);
    });
  });

  it('should have patterns for all numbers 0-9', () => {
    const numbers = '0123456789'.split('');
    numbers.forEach(number => {
      expect(MORSE_CODE[number]).toBeDefined();
      expect(MORSE_CODE[number].length).toBeGreaterThan(0);
    });
  });

  it('should have patterns for all punctuation', () => {
    const punctuation = ['.', ',', '?', '/', '=', '+', '-'];
    punctuation.forEach(char => {
      expect(MORSE_CODE[char]).toBeDefined();
      expect(MORSE_CODE[char].length).toBeGreaterThan(0);
    });
  });

  it('should use correct symbols for dit and dah', () => {
    expect(MORSE_CODE['E']).toBe('·');
    expect(MORSE_CODE['T']).toBe('−');
    expect(MORSE_CODE['A']).toBe('·−');
  });
});

describe('getMorsePattern', () => {
  it('should return pattern for valid character', () => {
    expect(getMorsePattern('A')).toBe('·−');
    expect(getMorsePattern('E')).toBe('·');
    expect(getMorsePattern('1')).toBe('·−−−−');
  });

  it('should handle lowercase characters', () => {
    expect(getMorsePattern('a')).toBe('·−');
    expect(getMorsePattern('e')).toBe('·');
  });

  it('should return undefined for invalid character', () => {
    expect(getMorsePattern('@')).toBeUndefined();
    expect(getMorsePattern(' ')).toBeUndefined();
  });
});
