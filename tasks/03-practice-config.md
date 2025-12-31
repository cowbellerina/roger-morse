# Task 3: Practice Mode - Configuration

## Overview

Build the configuration UI for Practice Mode where users select training sets and configure exercise settings.

## 3.1 Training Set Selector

Create `src/components/practice/TrainingSetSelector.tsx`:

Dropdown options:
- Koch Method sets (Koch 1, Koch 2, Koch 3, ...)
- Frequency sets (Freq 1, Freq 2, ...)
- Simple Pattern sets (All Dots, All Dashes, Simple Mixes, ...)
- Basic categories (Vowels, Consonants, Numbers, Punctuation)
- Custom

When "Custom" selected → show CharacterPicker

## 3.2 Character Picker

Create `src/components/practice/CharacterPicker.tsx`:

**Important:** The custom character selection from Practice mode is **shared** with the Glossary's "Custom" filter. When users select custom characters in Practice mode, those same characters will be shown when activating the "Custom" filter in the Glossary view. This provides a consistent experience across both views.

Two modes:
1. **Selection mode (default)**: Grid of characters with selection behavior
   - Use similar visual layout to CharacterGrid from Glossary, but create a separate component
   - CharacterGrid has flip behavior; CharacterPicker has selection/toggle behavior
   - Click to toggle selection (not flip)
   - Selected = highlighted border/background, unselected = dimmed
   - Include same filters as Glossary to aid selection

2. **Expert mode**: Text input
   - Toggle switch to enable
   - User types characters directly into a text input field
   - **Validation behavior**: Filter out invalid characters as user types (silent filtering)
   - Only valid Morse characters (A-Z, 0-9, and . , ? / = + -) are accepted
   - Invalid characters are ignored (not displayed in input)
   - Show count of valid characters selected (e.g., "12 characters selected")

## 3.3 Exercise Configuration Panel

Create `src/components/practice/ConfigPanel.tsx`:

| Setting | Input Type | Range | Default |
|---------|-----------|-------|---------|
| Character speed | Slider | 10-100 WPM | 60 |
| Character spacing | Dropdown | Tight/Normal/Relaxed/Very Relaxed | Normal |
| Group spacing | Dropdown | Tight/Normal/Relaxed/Very Relaxed | Normal |
| Characters per group | Slider | 1-10 | 5 |
| Number of groups | Slider | 1-50 | 20 |
| Prefix | Text input | max 5 chars | (empty) |
| Suffix | Text input | max 5 chars | (empty) |

Prefix/Suffix:
- Optional (empty = disabled)
- Only valid Morse characters allowed
- Show character count (e.g., "3/5")

## 3.4 Settings Persistence

Create `src/lib/storage.ts`:
- `saveSettings(settings)` - save to localStorage
- `loadSettings()` - load from localStorage with defaults

Create `src/hooks/useSettings.ts`:
- Load settings on mount
- Auto-save when settings change
- Return current settings and update functions

Settings to persist:
- Selected training set
- Custom character selection
- All config values (WPM, spacing, groups, etc.)
- Prefix/suffix

## 3.5 Practice View

Create `src/components/practice/PracticeView.tsx`:
- Compose TrainingSetSelector, ConfigPanel
- Show "Start" button
- Start button disabled when no characters selected
- For now: clicking Start logs the configuration (playback in Task 4)

## 3.6 Temporary App Integration

Modify `src/App.tsx`:
- Render PracticeView for testing

## Files to Create

- `src/components/practice/PracticeView.tsx`
- `src/components/practice/ConfigPanel.tsx`
- `src/components/practice/TrainingSetSelector.tsx`
- `src/components/practice/CharacterPicker.tsx`
- `src/hooks/useSettings.ts`
- `src/lib/storage.ts`

## Acceptance Criteria

- [ ] Training set dropdown shows all predefined sets
- [ ] Selecting a predefined set shows correct characters
- [ ] "Custom" option shows character picker
- [ ] Character picker allows multi-select
- [ ] Expert mode text input works
- [ ] All sliders have correct ranges and defaults
- [ ] Spacing dropdowns show all options
- [ ] Prefix/suffix inputs enforce 5-char max
- [ ] Invalid characters rejected in prefix/suffix
- [ ] Settings persist after page reload
- [ ] Start button disabled when no characters selected
- [ ] Start button enabled when characters selected
- [ ] App builds without errors
- [ ] Unit tests pass
- [ ] Integration tests pass

## Testing

### Unit Tests (Vitest)

Create `src/lib/storage.test.ts`:
- Test saveSettings/loadSettings round-trip
- Test loadSettings returns defaults when localStorage is empty
- Test loadSettings handles corrupted data gracefully

### Integration Tests (Cypress)

Create `cypress/e2e/practice-config.cy.ts`:
- Test training set selector shows all options
- Test selecting a set updates character count display
- Test custom character picker selection works
- Test settings sliders have correct ranges
- Test prefix/suffix validation (max 5 chars, valid chars only)
- Test settings persist after page reload
