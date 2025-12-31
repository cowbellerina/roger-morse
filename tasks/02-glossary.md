# Task 2: Alphabet Glossary

## Overview

Build the Alphabet Glossary - a reference grid for learning individual Morse code patterns with flashcard-style flip and filtering.

## 2.1 Character Grid

Create `src/components/glossary/CharacterGrid.tsx`:
- Flexible desktop grid layout displaying all Morse characters
- Characters: A-Z, 0-9, punctuation (. , ? / = + -)
- Desktop-optimized layout (works at desktop widths 1024px - 1920px)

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
- Click/tap also triggers audio playback at **20 WPM** (fixed speed for learning, independent of practice settings)
- When `disabled`: 30% opacity, no interaction (no flip, no audio)

**Rationale for 20 WPM:** This slower speed is optimal for learning individual character patterns, regardless of the user's practice speed settings.

## 2.3 Filter Bar

Create `src/components/glossary/FilterBar.tsx`:

Filter toggles (combinable):
- **Basic**: Vowels, Consonants, Numbers, Punctuation
- **Training sets**: Koch sets, Frequency sets, Simple pattern sets, Custom

**Note:** The "Custom" filter displays the shared custom character selection from Practice mode (see Task 3). This provides a consistent experience across both views.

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

- [ ] All 26 letters displayed in grid
- [ ] All 10 numbers displayed
- [ ] All 7 punctuation marks displayed (. , ? / = + -)
- [ ] Clicking a card flips it to show dot/dash pattern
- [ ] Clicking again flips back to letter
- [ ] Clicking plays the Morse audio for that character
- [ ] Basic filter toggles work (Vowels, Consonants, Numbers, Punctuation)
- [ ] Training set filter toggles work
- [ ] Filters can be combined
- [ ] Filtered-out characters are dimmed (30% opacity)
- [ ] Dimmed characters don't respond to clicks
- [ ] App builds without errors
- [ ] Integration tests pass

## Testing

### Integration Tests (Cypress)

Create `cypress/e2e/glossary.cy.ts`:
- Test all characters are displayed (26 letters, 10 numbers, punctuation)
- Test card flip shows pattern, click again shows letter
- Test filter toggles dim non-matching characters
- Test dimmed characters don't flip when clicked
- Test filter combinations work (Vowels + Numbers shows both)

## Visual Notes

- Cards should have subtle borders or elevation
- Flip animation should be smooth but quick (~200ms)
- Pattern display should use monospace/fixed-width for alignment
- Filter toggles should clearly indicate on/off state
