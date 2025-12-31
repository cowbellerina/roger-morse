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
- `MorseCharacter` - character with its dot/dash pattern
- `TrainingSet` - named set of characters
- `ExerciseSettings` - WPM, spacing, group size, etc.
- `Exercise` - generated exercise with groups
- `SpacingLevel` - Tight | Normal | Relaxed | Very Relaxed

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
- Initialize Web Audio API context
- Generate tone at 700 Hz (sine wave)
- 5ms attack/release ramp to avoid clicks

Functions needed:
- `playDit(wpm)` - play a dit with correct duration
- `playDah(wpm)` - play a dah (3× dit)
- `playCharacter(char, wpm)` - play full character with intra-character gaps
- `playSequence(chars, settings, onProgress?)` - play multiple characters with spacing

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
