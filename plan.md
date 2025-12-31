# Morse Code Trainer App

## Overview

A browser-based Morse code training application focused on listening practice. The app emphasizes audio-based learning where users listen to Morse code and write by hand, without interactive input validation. Designed as a professional tool with a minimal, robust UI.

---

## Features

### 1. Listening Mode

The primary training feature where users listen to randomized Morse code sequences.

#### 1.1 Training Sets

Users select which characters to practice from:

**Predefined Sets:**

- **Koch Method Progression** (grouped by learning stages):
  - Set 1: K, M
  - Set 2: K, M, R, S
  - Set 3: K, M, R, S, U, A
  - *(continues progressively through full alphabet)*

- **Character Frequency** (most common letters first):
  - Set 1: E, T, A, O
  - Set 2: E, T, A, O, I, N, S, R
  - *(continues through full alphabet by frequency)*

- **Simple Patterns** (grouped by dot/dash complexity):
  - All dots: E, I, S, H
  - All dashes: T, M, O
  - Simple mixes: A, N, D, U, W, G, K, R
  - *(continues by pattern complexity)*

- **Basic Categories:**
  - Vowels: A, E, I, O, U
  - Consonants: B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, W, X, Y, Z
  - Numbers: 0-9
  - Punctuation: . , ? / = + -

**Custom Sets:**

- **Selection mode (default):** User picks characters from the alphabet glossary grid with filters
- **Expert mode:** User types desired characters directly into a text input

#### 1.2 Exercise Configuration

All settings are displayed directly on the listening mode screen.

| Setting | Range | Default | Description |
|---------|-------|---------|-------------|
| Character speed | 10-100 WPM | 60 WPM | How fast individual characters are played |
| Character spacing | Tight / Normal / Relaxed / Very Relaxed | Normal | Pause between characters within a group |
| Group spacing | Tight / Normal / Relaxed / Very Relaxed | Normal | Pause between groups |
| Characters per group | 1-10 | 5 | How many characters in each group |
| Number of groups | 1-50 | 20 | Total groups in the exercise |

#### 1.3 Prefix/Suffix Cues (Optional)

- **Prefix:** Characters played before exercise begins (e.g., "===")
- **Suffix:** Characters played after exercise ends (e.g., "+")
- Both are optional and can be disabled entirely
- Maximum 5 characters each
- User can type custom characters or leave empty
- Cues do not appear in the review screen

#### 1.4 Playback Flow

1. User configures exercise settings
2. User clicks "Start"
3. If prefix is set, prefix plays first
4. Exercise plays: random characters from training set, organized into groups
5. If suffix is set, suffix plays after completion
6. Review screen appears

#### 1.5 Review Screen

After exercise completion:

- Display all played characters, visually separated by groups (e.g., `AAEEI OOUUU YYBBB`)
- **Replay button:** Replays the entire sequence with visual highlighting
  - Characters start slightly dimmed
  - Currently playing character/group shown at full opacity
- **Start New button:** Generates a new exercise with the same settings
- No individual character playback (users can use glossary for that)

#### 1.6 Randomization Behavior

- Characters are randomly selected from the training set
- Same character can appear multiple times (especially with small training sets)
- No weighting or tracking of user performance
- Strictly random selection (not all selected characters guaranteed to appear)

---

### 2. Alphabet Glossary

A reference grid for learning individual Morse code patterns.

#### 2.1 Display

- Grid layout of all characters
- Each cell shows the letter/number/symbol
- **Flashcard flip:** Click/tap a character to flip and reveal its dot/dash pattern (e.g., `·−` for A)
- Only letter OR pattern visible at any time (not both)
- Click/tap plays the audio for that character

#### 2.2 Filters

Filters dim/disable non-matching characters (don't hide them completely).

**Basic filters:**
- Vowels
- Consonants
- Numbers
- Punctuation

**Training set filters:**
- Koch progression sets (1-5, etc.)
- Simple pattern sets
- Frequency sets
- Custom (shows user's saved custom set if any)

---

### 3. Navigation

- Tab-based navigation between Listening Mode and Glossary
- Two tabs: "Practice" and "Glossary"

---

### 4. Settings Persistence

- All user settings are saved between sessions
- Includes: speed settings, spacing preferences, last used training set, prefix/suffix configuration
- Exact storage mechanism TBD (likely localStorage)

---

## User Interface

### Theme

- Warm dark mode
- Similar aesthetic to Claude Code but with a different accent color (not orange)
- Professional, minimal appearance
- No unnecessary decorations or animations

### Design Principles

- Minimal UI - no tooltips or onboarding
- Professional tool for focused practice
- Desktop-primary (mobile not prioritized)
- No visual feedback synchronized with audio (audio only)
- No keyboard input listening - all interaction via click/tap

---

## Out of Scope (for initial version)

- Mobile-optimized layouts
- Keyboard shortcuts
- User accounts or cloud sync
- Performance tracking or statistics
- Interactive quizzes with answer validation
- Prosigns or multi-character sequences as single units
- Visual audio feedback (flashing lights, waveforms)

---

## Implementation

See `CLAUDE.md` for technical details (tech stack, code style, testing approach).

Implementation tasks are in `tasks/` directory, to be completed sequentially.
