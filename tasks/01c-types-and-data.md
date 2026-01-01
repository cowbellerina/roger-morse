# Task 1c: Types and Data

## Overview

Define TypeScript types, create Morse code mappings, and implement training sets.

## Prerequisites

- Task 1b (Testing Setup) must be complete

## Steps

### 1. Create Type Definitions

Create `src/types/index.ts`:

```typescript
export type SpacingLevel = 'Tight' | 'Normal' | 'Relaxed' | 'Very Relaxed';

export interface MorseCharacter {
  character: string;
  pattern: string; // e.g., '·−' for A
}

export interface TrainingSet {
  id: string;
  name: string;
  characters: string[];
}

export interface ExerciseSettings {
  wpm: number;
  characterSpacing: SpacingLevel;
  groupSpacing: SpacingLevel;
  charactersPerGroup: number;
  numberOfGroups: number;
  prefix: string;
  suffix: string;
  selectedCharacters: string[];
}

export interface Exercise {
  groups: string[][];  // e.g., [['A','E','I'], ['O','U','A'], ...]
  settings: ExerciseSettings;
}

export interface Position {
  groupIndex: number;  // 0-indexed
  charIndex: number;   // 0-indexed within the group
}
```

### 2. Create Morse Code Mappings

Create `src/lib/morse.ts`:

Define a mapping object for all supported characters:
- Letters: A-Z
- Numbers: 0-9
- Punctuation: . , ? / = + -

Use `·` for dit and `−` for dah.

Example structure:
```typescript
export const MORSE_CODE: Record<string, string> = {
  'A': '·−',
  'B': '−···',
  // ... etc
}

export function getMorsePattern(char: string): string | undefined {
  return MORSE_CODE[char.toUpperCase()];
}
```

### 3. Create Training Sets

Create `src/lib/trainingSets.ts`:

Implement the following training set categories:

**Koch Method** (cumulative sets based on this order):
```
K M R S U A P T L O W I . N J E F 0 Y V , G 5 / Q 9 Z H 3 8 B ? 4 2 7 C 1 D 6 X
```

- Koch 1: K, M
- Koch 2: K, M, R, S
- Koch 3: K, M, R, S, U, A
- Continue through all 40 characters

**Frequency-based** (by common usage, cumulative):
- Frequency 1: E, T, A, O
- Frequency 2: E, T, A, O, I, N, S, R
- Continue through alphabet

**Simple Patterns** (by dot/dash structure):
- All dots: E, I, S, H
- All dashes: T, M, O
- Simple mixes: A, N, D, U, W, G, K, R
- Continue by complexity

**Basic Categories**:
- Vowels: A, E, I, O, U
- Consonants: B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, W, X, Y, Z
- Numbers: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9
- Punctuation: . , ? / = + -

Export as:
```typescript
export const TRAINING_SETS: TrainingSet[] = [
  // ... all training sets
]
```

### 4. Write Unit Tests

Create `src/lib/morse.test.ts`:
- Test that all letters A-Z have patterns
- Test that all numbers 0-9 have patterns
- Test that all punctuation has patterns
- Test getMorsePattern function

Create `src/lib/trainingSets.test.ts`:
- Test Koch sets are cumulative
- Test basic categories have correct characters
- Test vowels = A, E, I, O, U
- Test all sets have valid IDs and names

## Acceptance Criteria

- [ ] All TypeScript types are defined in `src/types/index.ts`
- [ ] Morse code mappings cover all required characters (A-Z, 0-9, punctuation)
- [ ] All training sets are implemented
- [ ] Koch sets are cumulative (each set includes all previous characters)
- [ ] Unit tests pass for morse.ts
- [ ] Unit tests pass for trainingSets.ts
- [ ] `npm run test` passes
- [ ] `npm run build` completes without TypeScript errors

## Next Steps

After completion, proceed to Task 1d (Audio Engine).
