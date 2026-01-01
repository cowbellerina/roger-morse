# Task 3: Practice Mode - Configuration

## Overview

Build the configuration UI for Practice Mode where users select training sets and configure exercise settings.

**Design Decisions:**
- Character count display: Next to training set dropdown
- Start button: Sticky footer at bottom of page
- Settings persistence: All-or-nothing (corrupted data = use all defaults)
- Custom character selection: Not implemented (skipped)

## 3.1 Training Set Selector

Create `src/components/practice/TrainingSetSelector.tsx`:

Dropdown options:
- Koch Method sets (Koch 1, Koch 2, Koch 3, ...)
- Frequency sets (Freq 1, Freq 2, ...)
- Simple Pattern sets (All Dots, All Dashes, Simple Mixes, ...)
- Basic categories (Vowels, Consonants, Numbers, Punctuation)

Display character count next to dropdown (e.g., "5 characters" for vowels)

## 3.2 Exercise Configuration Panel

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

## 3.3 Settings Persistence

Create `src/lib/storage.ts`:
- `saveSettings(settings)` - save to localStorage
- `loadSettings()` - load from localStorage with defaults
- **Error handling**: If data is corrupted or invalid, return all defaults (all-or-nothing)

Create `src/hooks/useSettings.ts`:
- Load settings on mount
- Auto-save when settings change
- Return current settings and update functions

Settings to persist:
- Selected training set ID
- All config values (WPM, spacing, groups, etc.)
- Prefix/suffix

## 3.4 Practice View

Create `src/components/practice/PracticeView.tsx`:
- Compose TrainingSetSelector, ConfigPanel
- **Sticky footer** with "Start" button at bottom of page
- Start button disabled when selected training set has 0 characters
- For now: clicking Start logs the configuration (playback in Task 4)

## 3.5 Temporary App Integration

Modify `src/App.tsx`:
- Render PracticeView for testing

## Files to Create

- `src/components/practice/PracticeView.tsx`
- `src/components/practice/ConfigPanel.tsx`
- `src/components/practice/TrainingSetSelector.tsx`
- `src/hooks/useSettings.ts`
- `src/lib/storage.ts`

## Acceptance Criteria

- [ ] Training set dropdown shows all predefined sets
- [ ] Character count displays next to dropdown
- [ ] Selecting a set updates character count
- [ ] All sliders have correct ranges and defaults
- [ ] Spacing dropdowns show all options
- [ ] Prefix/suffix inputs enforce 5-char max
- [ ] Invalid characters rejected in prefix/suffix
- [ ] Settings persist after page reload
- [ ] Corrupted settings data falls back to all defaults
- [ ] Start button in sticky footer at bottom
- [ ] Start button disabled when selected set has 0 characters
- [ ] App builds without errors
- [ ] Unit tests pass
- [ ] Integration tests pass

## Testing

### Unit Tests (Vitest)

Create `src/lib/storage.test.ts`:
- Test saveSettings/loadSettings round-trip
- Test loadSettings returns defaults when localStorage is empty
- Test loadSettings handles corrupted data gracefully (returns all defaults)

### Integration Tests (Cypress)

Create `cypress/e2e/practice-config.cy.ts`:
- Test selecting a set updates character count display
- Test prefix/suffix validation (max 5 chars, invalid chars rejected)
- Test settings persist after page reload
- Test Start button disabled when set has 0 characters

Note: Don't test configuration values (dropdown options, slider ranges) - these are guaranteed by TypeScript and specs. Focus on interactive behaviors only.
