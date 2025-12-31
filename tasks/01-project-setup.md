# Task 1: Project Setup & Core Infrastructure

## Overview

Initialize the project with Vite + React + TypeScript, configure Tailwind CSS, Cypress, and Vitest, and build the core audio engine for Morse code playback.

## 1.1 Initialize Project

- Create Vite + React + TypeScript project
- Configure Tailwind CSS with warm dark theme
- Set up Cypress for integration testing
- Set up Vitest for unit testing
- Create the project structure:

```
src/
├── components/
│   ├── common/
│   ├── practice/
│   └── glossary/
├── hooks/
├── lib/
├── types/
├── App.tsx
├── main.tsx
└── index.css
```

## 1.2 Core Data & Types

Create `src/types/index.ts`:

```typescript
// Spacing levels for character and group spacing
type SpacingLevel = 'Tight' | 'Normal' | 'Relaxed' | 'Very Relaxed';

// Character with its Morse code pattern
interface MorseCharacter {
  character: string;
  pattern: string; // e.g., '·−' for A
}

// Named training set
interface TrainingSet {
  id: string;
  name: string;
  characters: string[];
}

// Exercise settings
interface ExerciseSettings {
  wpm: number;
  characterSpacing: SpacingLevel;
  groupSpacing: SpacingLevel;
  charactersPerGroup: number;
  numberOfGroups: number;
  prefix: string;
  suffix: string;
  selectedCharacters: string[];
}

// Generated exercise with groups
interface Exercise {
  groups: string[][];  // e.g., [['A','E','I'], ['O','U','A'], ...]
  settings: ExerciseSettings;
}

// Playback position tracker
interface Position {
  groupIndex: number;  // 0-indexed
  charIndex: number;   // 0-indexed within the group
}
```

Create `src/lib/morse.ts`:
- Morse code mapping for A-Z, 0-9, and punctuation (. , ? / = + -)
- Use `·` for dit, `−` for dah

Create `src/lib/trainingSets.ts`:
- **Koch Method** (cumulative sets): K,M → K,M,R,S → K,M,R,S,U,A → ...
- **Frequency** (cumulative): E,T,A,O → E,T,A,O,I,N,S,R → ...
- **Simple Patterns**: All dots (E,I,S,H), All dashes (T,M,O), Simple mixes, etc.
- **Basic categories**: Vowels, Consonants, Numbers, Punctuation

## 1.3 Audio Engine

Create `src/lib/audio.ts`:
- Initialize Web Audio API context (lazy initialization on first user interaction)
- Generate tone at 700 Hz (sine wave)
- 5ms attack/release ramp to avoid clicks
- Handle browser autoplay policies and initialization failures gracefully

Functions needed:

```typescript
// Initialize audio context (call on first user interaction)
function initializeAudioContext(): Promise<void>

// Play individual dit/dah
function playDit(wpm: number): Promise<void>
function playDah(wpm: number): Promise<void>

// Play a single character with intra-character gaps
function playCharacter(char: string, wpm: number): Promise<void>

// Playback controller for stopping sequences
interface PlaybackController {
  stop: () => void;
  promise: Promise<void>;
}

// Play a complete exercise sequence with prefix/suffix
// - groups: the exercise groups to play
// - settings: includes WPM, spacing, prefix, suffix
// - onProgress: called for each character with its position
function playSequence(
  groups: string[][],
  settings: ExerciseSettings,
  onProgress?: (groupIndex: number, charIndex: number) => void
): PlaybackController
```

**Important implementation notes:**
- `playSequence` handles prefix/suffix internally based on settings
- Prefix plays before groups, suffix plays after groups
- Prefix/suffix do NOT trigger onProgress callbacks
- Return PlaybackController to allow cancellation
- All functions return Promises for async coordination
- Handle Web Audio initialization failures with user-friendly errors

Timing calculations:
- Dit duration: `1200 / WPM` ms
- Dah duration: `3 × dit`
- Intra-character gap: `1 × dit`
- Inter-character gap: `3 × dit × spacingMultiplier`
- Inter-group gap: `7 × dit × spacingMultiplier`

Spacing multipliers:
| Setting | Multiplier |
|---------|------------|
| Tight | 1.0 |
| Normal | 1.5 |
| Relaxed | 2.5 |
| Very Relaxed | 4.0 |

## 1.4 Theme Configuration

Configure Tailwind (`tailwind.config.js`) with warm dark mode:
- Background: warm dark gray (e.g., `#1c1917` or similar)
- Surface: slightly lighter warm gray
- Text: warm off-white
- Accent: NOT orange (suggest teal, muted gold, or similar)
- Ensure good contrast ratios

## Acceptance Criteria

- [ ] `npm run dev` starts the development server
- [ ] `npm run build` completes without errors
- [ ] Tailwind CSS is working with dark theme
- [ ] Cypress is configured and `npm run cypress:open` works
- [ ] Vitest is configured and `npm run test` works
- [ ] All TypeScript types are defined
- [ ] Morse mappings cover A-Z, 0-9, punctuation
- [ ] All training sets are defined with correct character groupings
- [ ] Audio engine can play individual characters
- [ ] Audio timing is correct (verify at 20 WPM for easy testing)
- [ ] Audio context initializes on first user interaction (not on page load)
- [ ] Audio initialization failures are handled gracefully with error messages
- [ ] PlaybackController allows stopping sequences mid-playback

## Testing

### Unit Tests (Vitest)

Create `src/lib/morse.test.ts`:
- Test that all letters A-Z have valid patterns
- Test that all numbers 0-9 have valid patterns
- Test that punctuation characters have valid patterns

Create `src/lib/trainingSets.test.ts`:
- Test Koch sets are cumulative (set N contains all characters from set N-1)
- Test basic categories contain expected characters (vowels = A,E,I,O,U)

Create `src/lib/audio.test.ts`:
- Test timing calculations (dit duration at various WPM values)
- Test spacing multiplier calculations

## Verification

After completion, manually verify:
1. Run the app and check dark theme applies
2. In browser console, test audio: import and call `playCharacter('A', 20)`
3. Verify the sound plays correctly (dit-dah pattern)
