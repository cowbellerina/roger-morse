# Task 4: Practice Mode - Playback

## Overview

Implement exercise generation and the playback engine. When Start is clicked, generate a random exercise and play it.

## 4.1 Exercise Generation

Add to `src/lib/exercise.ts` (or create new):

```typescript
interface Exercise {
  groups: string[][];  // e.g., [['A','E','I'], ['O','U','A'], ...]
  settings: ExerciseSettings;
}

function generateExercise(
  characters: string[],
  groupSize: number,
  groupCount: number
): Exercise
```

Behavior:
- Randomly select characters from the available set
- Same character CAN repeat (strictly random)
- Not all characters guaranteed to appear
- Organize into groups based on settings

## 4.2 Exercise Hook

Create/update `src/hooks/useExercise.ts`:

State machine:
- `idle` - waiting for Start
- `playing` - audio playing
- `complete` - exercise done, show review

```typescript
interface UseExerciseReturn {
  state: 'idle' | 'playing' | 'complete';
  exercise: Exercise | null;
  currentPosition: { groupIndex: number; charIndex: number } | null;
  start: () => void;
  replay: () => void;
  startNew: () => void;
}
```

## 4.3 Playback Sequence

When `start()` is called:

1. Generate exercise from current settings
2. Set state to `playing`
3. If prefix set: play prefix characters (with character spacing)
4. For each group:
   - For each character: play character, wait for character spacing
   - After group: wait for group spacing
5. If suffix set: play suffix characters
6. Set state to `complete`

## 4.4 Position Tracking

Track current position during playback:
- `currentPosition.groupIndex` - which group (0-indexed)
- `currentPosition.charIndex` - which character in group (0-indexed)
- Update as each character plays
- Used in Task 5 for replay highlighting

## 4.5 Playback UI

Create `src/components/practice/PlaybackControls.tsx`:
- Show "Start" button when `idle`
- Show "Playing..." indicator when `playing`
- Hidden when `complete` (Review takes over)

Update `src/components/practice/PracticeView.tsx`:
- Integrate useExercise hook
- Show PlaybackControls
- Pass exercise to Review (Task 5)

## Files to Create/Modify

**Create:**
- `src/lib/exercise.ts`
- `src/components/practice/PlaybackControls.tsx`

**Modify:**
- `src/hooks/useExercise.ts`
- `src/lib/audio.ts` - ensure sequence playback supports callbacks
- `src/components/practice/PracticeView.tsx`

## Acceptance Criteria

- [ ] Clicking Start generates a random exercise
- [ ] Exercise uses selected training set characters
- [ ] Exercise respects group size setting
- [ ] Exercise respects group count setting
- [ ] Prefix plays before exercise (when set)
- [ ] Suffix plays after exercise (when set)
- [ ] WPM setting affects playback speed
- [ ] Character spacing setting affects pauses between characters
- [ ] Group spacing setting affects pauses between groups
- [ ] State transitions: idle → playing → complete
- [ ] Current position updates as playback progresses
- [ ] Exercise data preserved for Review screen
- [ ] App builds without errors
- [ ] Unit tests pass
- [ ] Integration tests pass

## Testing

### Unit Tests (Vitest)

Create `src/lib/exercise.test.ts`:
- Test generateExercise produces correct number of groups
- Test generateExercise produces correct group sizes
- Test generateExercise only uses characters from provided set
- Test edge case: single character set still works (repeats allowed)

### Integration Tests (Cypress)

Add to `cypress/e2e/practice-flow.cy.ts`:
- Test clicking Start transitions to playing state
- Test exercise completes and shows review screen
- Test exercise respects group count setting (verify character count in review)

### Manual Verification

At slow speed (20 WPM):
1. Set 2 groups, 3 characters each
2. Select "Vowels" training set
3. Set prefix "=" and suffix "+"
4. Click Start
5. Verify: "=" plays, then 3 vowels, pause, 3 vowels, then "+"
6. Verify state shows "complete" after playback
