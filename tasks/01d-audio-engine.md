# Task 1d: Audio Engine

## Overview

Build the core audio engine using Web Audio API for playing Morse code sequences.

## Prerequisites

- Task 1c (Types and Data) must be complete

## Steps

### 1. Implement Audio Context

Create `src/lib/audio.ts`:

Initialize Web Audio API with lazy initialization (on first user interaction) to handle browser autoplay policies.

```typescript
let audioContext: AudioContext | null = null;

export async function initializeAudioContext(): Promise<void> {
  if (audioContext) return;

  audioContext = new AudioContext();

  // Resume if suspended (browser autoplay policy)
  if (audioContext.state === 'suspended') {
    await audioContext.resume();
  }
}
```

### 2. Implement Basic Tone Generation

Create functions to play individual dits and dahs:

**Technical specs:**
- Frequency: 700 Hz
- Waveform: Sine wave
- Attack/Release: 5ms linear ramp (prevents clicks)

**Timing (PARIS standard):**
- Dit duration: `1200 / WPM` milliseconds
- Dah duration: `3 × dit`

```typescript
async function playDit(wpm: number): Promise<void> {
  // Calculate dit duration
  // Create oscillator at 700 Hz
  // Apply 5ms attack/release ramps
  // Play for dit duration
}

async function playDah(wpm: number): Promise<void> {
  // Calculate dah duration (3 × dit)
  // Create oscillator at 700 Hz
  // Apply 5ms attack/release ramps
  // Play for dah duration
}
```

### 3. Implement Character Playback

Create function to play a single character with proper spacing:

```typescript
async function playCharacter(char: string, wpm: number): Promise<void> {
  const pattern = getMorsePattern(char);
  if (!pattern) return;

  const ditDuration = 1200 / wpm;

  for (let i = 0; i < pattern.length; i++) {
    const symbol = pattern[i];

    if (symbol === '·') {
      await playDit(wpm);
    } else if (symbol === '−') {
      await playDah(wpm);
    }

    // Intra-character gap (between dits/dahs): 1 × dit
    if (i < pattern.length - 1) {
      await sleep(ditDuration);
    }
  }
}
```

### 4. Implement Spacing Multipliers

```typescript
function getSpacingMultiplier(level: SpacingLevel): number {
  const multipliers = {
    'Tight': 1.0,
    'Normal': 1.5,
    'Relaxed': 2.5,
    'Very Relaxed': 4.0,
  };
  return multipliers[level];
}
```

### 5. Implement Sequence Playback with Cancellation

Create a playback controller that allows stopping mid-sequence:

```typescript
export interface PlaybackController {
  stop: () => void;
  promise: Promise<void>;
}

export function playSequence(
  groups: string[][],
  settings: ExerciseSettings,
  onProgress?: (groupIndex: number, charIndex: number) => void
): PlaybackController {
  let shouldStop = false;

  const promise = (async () => {
    if (!audioContext) {
      throw new Error('Audio context not initialized');
    }

    const ditDuration = 1200 / settings.wpm;
    const charGap = ditDuration * 3 * getSpacingMultiplier(settings.characterSpacing);
    const groupGap = ditDuration * 7 * getSpacingMultiplier(settings.groupSpacing);

    // Play prefix if set
    if (settings.prefix) {
      for (const char of settings.prefix) {
        if (shouldStop) return;
        await playCharacter(char, settings.wpm);
        await sleep(charGap);
      }
      // Extra gap after prefix
      await sleep(groupGap);
    }

    // Play groups
    for (let g = 0; g < groups.length; g++) {
      if (shouldStop) return;

      const group = groups[g];
      for (let c = 0; c < group.length; c++) {
        if (shouldStop) return;

        // Notify progress (prefix does NOT trigger this)
        onProgress?.(g, c);

        await playCharacter(group[c], settings.wpm);

        // Character gap (except after last char in group)
        if (c < group.length - 1) {
          await sleep(charGap);
        }
      }

      // Group gap (except after last group)
      if (g < groups.length - 1) {
        await sleep(groupGap);
      }
    }

    // Play suffix if set
    if (settings.suffix) {
      await sleep(groupGap);
      for (const char of settings.suffix) {
        if (shouldStop) return;
        await playCharacter(char, settings.wpm);
        await sleep(charGap);
      }
    }
  })();

  return {
    stop: () => { shouldStop = true; },
    promise,
  };
}
```

### 6. Helper Functions

```typescript
function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
```

### 7. Write Unit Tests

Create `src/lib/audio.test.ts`:
- Test dit duration calculation at various WPM (20, 60, 100)
- Test spacing multiplier calculation for all levels
- Test that dah = 3 × dit
- Test character gap = 3 × dit × multiplier
- Test group gap = 7 × dit × multiplier

Example:
```typescript
describe('Timing calculations', () => {
  it('calculates dit duration correctly', () => {
    expect(1200 / 20).toBe(60); // 60ms at 20 WPM
    expect(1200 / 60).toBe(20); // 20ms at 60 WPM
  });

  it('calculates spacing multipliers', () => {
    expect(getSpacingMultiplier('Tight')).toBe(1.0);
    expect(getSpacingMultiplier('Normal')).toBe(1.5);
    // ...
  });
});
```

## Acceptance Criteria

- [ ] Audio context initializes lazily on first user interaction
- [ ] Can play individual dits and dahs at specified WPM
- [ ] Can play complete characters with correct patterns
- [ ] Timing follows PARIS standard (1200/WPM formula)
- [ ] 5ms attack/release ramps prevent clicking
- [ ] Spacing multipliers work correctly
- [ ] playSequence handles prefix and suffix
- [ ] Prefix/suffix do NOT trigger onProgress callbacks
- [ ] PlaybackController can stop sequences mid-playback
- [ ] Audio initialization errors are handled gracefully
- [ ] Unit tests pass
- [ ] `npm run test` passes
- [ ] `npm run build` completes without errors

## Manual Testing

After implementation, test in browser console:

```javascript
import { initializeAudioContext, playCharacter } from './lib/audio'

// Initialize (requires user gesture)
await initializeAudioContext()

// Play 'A' at 20 WPM (slow for easy verification)
await playCharacter('A', 20)
// Should hear: dit-dah (short beep, pause, long beep)

// Play 'SOS' sequence
await playCharacter('S', 20)  // dit-dit-dit
await new Promise(r => setTimeout(r, 180)) // character gap
await playCharacter('O', 20)  // dah-dah-dah
await new Promise(r => setTimeout(r, 180))
await playCharacter('S', 20)  // dit-dit-dit
```

## Next Steps

After completion, proceed to Task 1e (Theme Configuration).
