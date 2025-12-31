# Task 5: Practice Mode - Review

## Overview

Build the Review screen shown after exercise completion. Display what was played, allow replay with highlighting, and start new exercises.

## 5.1 Review Screen

Create `src/components/practice/ReviewScreen.tsx`:

Props:
- `exercise: Exercise` - the completed exercise
- `currentPosition: Position | null` - for replay highlighting
- `isReplaying: boolean` - whether replay is in progress
- `onReplay: () => void`
- `onStartNew: () => void`
- `onBack: () => void` - return to config without playing

Display:
- All played characters with visual group separation
- Example: `AAEEI  OOUUU  YYBBB`
- Use spaces or visual dividers between groups
- Monospace or clear typography
- Prefix/suffix NOT shown (only exercise content)

Buttons:
- **Replay** - play the same exercise again
- **Start New** - generate and play a new exercise
- **Back to Settings** (or similar) - return to config

## 5.2 Replay Highlighting

During replay (`isReplaying === true`):
- All characters start dimmed (50% opacity)
- As each character plays, it becomes full opacity (100%)
- Character stays at full opacity after playing
- Creates a "reveal" effect

Implementation:
- Use `currentPosition` to determine which characters are "revealed"
- All characters at positions before current = full opacity
- Current character = full opacity (being played)
- Future characters = dimmed

CSS approach:
```css
.character { opacity: 0.5; transition: opacity 150ms; }
.character.played { opacity: 1; }
```

## 5.3 State Integration

Update `src/hooks/useExercise.ts`:
- `replay()` - reset position, play same exercise again
- `startNew()` - generate new exercise, play it
- Preserve exercise data between replays

Update `src/components/practice/PracticeView.tsx`:
- Show ReviewScreen when state is `complete`
- Hide ConfigPanel during review
- Wire up replay/startNew/back handlers

State flow:
```
idle → playing → complete (Review visible)
                    ↓
              [Replay] → playing → complete
                    ↓
           [Start New] → playing → complete
                    ↓
              [Back] → idle (Config visible)
```

## 5.4 Layout

When state is `complete`:
- ConfigPanel hidden
- ReviewScreen visible
- Clear visual hierarchy

When state is `idle`:
- ConfigPanel visible
- ReviewScreen hidden

## Files to Create/Modify

**Create:**
- `src/components/practice/ReviewScreen.tsx`

**Modify:**
- `src/hooks/useExercise.ts` - add replay, startNew functions
- `src/components/practice/PracticeView.tsx` - conditional rendering

## Acceptance Criteria

- [ ] Review screen appears after exercise completes
- [ ] All played characters displayed
- [ ] Groups visually separated (spaces or dividers)
- [ ] Prefix/suffix NOT shown in review
- [ ] Replay button plays the same exercise
- [ ] During replay, highlighting progresses character by character
- [ ] Characters become visible as they play
- [ ] Highlighting animation is smooth (~150ms transition)
- [ ] Start New generates and plays a fresh exercise
- [ ] Back button returns to config screen
- [ ] App builds without errors
- [ ] Integration tests pass

## Testing

### Integration Tests (Cypress)

Add to `cypress/e2e/practice-flow.cy.ts`:
- Test review screen displays correct number of characters after exercise
- Test groups are visually separated in review
- Test Replay button plays the same exercise (same characters appear)
- Test Start New generates different exercise
- Test Back button returns to config screen
- Test prefix/suffix are NOT displayed in review

## Visual Design

- Characters large enough to read easily
- Clear contrast between dimmed (50%) and active (100%)
- Groups obviously separated
- Buttons prominent and accessible
- Keep design minimal and professional
