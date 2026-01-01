# Task 2: Alphabet Glossary

## Overview

Build the Alphabet Glossary - a reference grid for learning individual Morse code patterns with flashcard-style flip and filtering.

**Design Decisions:**
- Grid layout: 8 columns (desktop-optimized)
- Filters: Checkbox-style toggles
- Audio initialization: Silent on first click (no error UI)

## 2.1 Character Grid

Create `src/components/glossary/CharacterGrid.tsx`:
- 8-column grid layout displaying all Morse characters
- Characters: A-Z, 0-9, punctuation (. , ? / = + -)
- Desktop-optimized layout (43 characters total)

## 2.2 Character Card

Create `src/components/glossary/CharacterCard.tsx`:

Props:
- `character: string` - the character to display
- `pattern: string` - dot/dash pattern (e.g., "·−")
- `disabled?: boolean` - dimmed state from filtering
- `onPlay: () => void` - callback to play audio

Behavior:
- Shows letter/number/symbol by default
- Click/tap flips to show dot/dash pattern
- Only letter OR pattern visible (never both)
- Click/tap also triggers audio playback at **12 WPM** (fixed speed for learning, independent of practice settings)
- First click initializes AudioContext silently (no error UI if initialization fails)
- When `disabled`: 30% opacity, no interaction (no flip, no audio)

**Rationale for 12 WPM:** This slower speed is optimal for learning individual character patterns, regardless of the user's practice speed settings.

## 2.3 Filter Bar

Create `src/components/glossary/FilterBar.tsx`:

**UI Style:** Checkbox-style toggles with clear on/off state

Filter toggles (combinable):
- **Basic**: Vowels, Consonants, Numbers, Punctuation
- **Training sets**: Koch sets, Frequency sets, Simple pattern sets

Behavior:
- Multiple filters can be active simultaneously
- Active filters combine (union): Vowels + Numbers shows both
- If no filters active, all characters are enabled

## 2.4 Glossary View

Create `src/components/glossary/GlossaryView.tsx`:
- Composes FilterBar and CharacterGrid
- Manages filter state
- Passes disabled state to cards based on active filters

## 2.5 Temporary App Integration

Modify `src/App.tsx`:
- Render GlossaryView for testing
- Will be replaced with tab navigation in Task 6

## Files to Create

- `src/components/glossary/GlossaryView.tsx`
- `src/components/glossary/CharacterGrid.tsx`
- `src/components/glossary/CharacterCard.tsx`
- `src/components/glossary/FilterBar.tsx`

## Acceptance Criteria

- [ ] Grid displays in 8-column layout
- [ ] Clicking a card flips it to show dot/dash pattern
- [ ] Clicking again flips back to letter
- [ ] Clicking plays the Morse audio for that character at 12 WPM
- [ ] AudioContext initializes silently on first click
- [ ] Checkbox-style filter toggles work (Vowels, Consonants, Numbers, Punctuation)
- [ ] Training set filter toggles work
- [ ] Filters can be combined
- [ ] Filtered-out characters are dimmed (30% opacity)
- [ ] Dimmed characters don't respond to clicks
- [ ] App builds without errors
- [ ] Integration tests pass

## Testing

### Integration Tests (Cypress)

Create `cypress/e2e/glossary.cy.ts`:
- Test card flip shows pattern, click again shows letter
- Test filter toggles dim non-matching characters
- Test dimmed characters don't flip when clicked
- Test filter combinations work (Vowels + Numbers shows both)

Note: We don't test that "all 43 characters are displayed" - this is configuration data guaranteed by TypeScript. Focus on interactive behavior.

## Visual Notes

- Cards should have subtle borders or elevation
- Flip animation should be smooth but quick (~200ms)
- Pattern display should use monospace/fixed-width for alignment
- Filter toggles should clearly indicate on/off state
