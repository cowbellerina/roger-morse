# Morse Code Trainer - Project Guide

## Project Overview

A browser-based Morse code training application for listening practice. Users listen to randomized Morse code sequences and write by hand - no interactive input validation. Professional tool with minimal UI.

**Key documents:**
- `plan.md` - Full feature specifications and requirements
- `tasks/*.md` - Implementation tasks with detailed requirements

## Technology Stack

- **Runtime:** Node.js 20+
- **Package Manager:** npm
- **Framework:** React 18+ with TypeScript (strict mode)
- **Build:** Vite
- **Styling:** Tailwind CSS (warm dark theme with muted gold accent)
- **Testing:** Cypress + Testing Library (integration) + Vitest (unit)
- **Audio:** Web Audio API (700 Hz sine wave)
- **State:** React hooks + Context (no external state libraries)
- **Persistence:** localStorage

## Code Style

### TypeScript
- Strict mode enabled
- Explicit return types on functions
- Interfaces for object shapes, types for unions/primitives
- No `any` - use `unknown` if type is truly unknown

### React
- Functional components only (no classes)
- Custom hooks for reusable logic (prefix with `use`)
- Props interfaces named `{ComponentName}Props`
- Destructure props in function signature

### Tailwind CSS
- Use utility classes directly (no CSS-in-JS)
- Follow the warm dark theme defined in `tailwind.config.js`
- Avoid `!important`

### File Organization
```
src/
├── components/
│   ├── common/      # Shared UI components (Button, Tabs, etc.)
│   ├── practice/    # Practice mode components
│   └── glossary/    # Glossary components
├── hooks/           # Custom React hooks
├── lib/             # Pure utilities (no React)
├── types/           # TypeScript type definitions
└── App.tsx
```

## Testing

### Integration Tests (Cypress + Testing Library)
- Use `@testing-library/cypress` for queries
- Test real user flows end-to-end
- Prefer Testing Library queries (`findByRole`, `findByText`) over `data-testid`
- Use `data-testid` only when semantic queries aren't practical
- Files: `cypress/e2e/*.cy.ts`

**data-testid naming convention:**
- Use kebab-case (e.g., `practice-start-button`)
- Be descriptive (e.g., `glossary-character-card-a` vs `card-1`)
- Namespace by feature area:
  - Practice mode: `practice-*`
  - Glossary: `glossary-*`
  - Common UI: `common-*`
- Examples:
  - `practice-start-button`
  - `practice-wpm-slider`
  - `glossary-character-card-a`
  - `glossary-filter-vowels`
  - `common-tab-practice`

### Unit Tests (Vitest)
- Focus on **business logic** in `src/lib/`
- Test happy paths and important edge cases
- Do NOT aim for 100% coverage
- Keep unit tests minimal and high-impact
- Skip trivial functions - if it's obvious, don't test it
- Files: `src/**/*.test.ts`

## Key Technical Details

### Morse Code Timing

Standard "PARIS" timing at X WPM:
- Dit: `1200 / X` ms
- Dah: `3 × dit`
- Intra-character gap: `1 × dit`
- Inter-character gap: `3 × dit × spacingMultiplier`
- Inter-group gap: `7 × dit × spacingMultiplier`

**Spacing multipliers:**
| Setting | Multiplier |
|---------|------------|
| Tight | 1.0 |
| Normal | 1.5 |
| Relaxed | 2.5 |
| Very Relaxed | 4.0 |

### Audio
- Frequency: 700 Hz
- Waveform: Sine
- Attack/Release: 5ms ramp (avoid clicks)

### Training Sets

Koch Method order (40 characters):
```
K M R S U A P T L O W I . N J E F 0 Y V , G 5 / Q 9 Z H 3 8 B ? 4 2 7 C 1 D 6 X
```

Sets are cumulative: Koch 1 = K,M; Koch 2 = K,M,R,S; etc.

## UI/UX Guidelines

- **Minimal UI** - no tooltips, no onboarding, no unnecessary decorations
- **Desktop-primary** - mobile not prioritized
- **No keyboard shortcuts** - all interaction via click/tap
- **Dark theme** - warm colors, professional appearance
- **No visual audio feedback** - audio only, no flashing lights

## Common Commands

```bash
npm run dev          # Start development server
npm run build        # Production build
npm run test         # Run unit tests
npm run cypress:open # Open Cypress test runner
npm run cypress:run  # Run Cypress tests headless
```

## Implementation Workflow

Tasks are in `tasks/` directory. Complete them sequentially:

1. Read the task file thoroughly
2. Implement according to requirements
3. Verify acceptance criteria
4. Run `npm run build` to ensure no errors
5. **Run all tests and verify they pass:**
   - Run `npm run test` (unit tests)
   - If the task includes Cypress tests, start dev server and run `npm run cypress:run`
   - **CRITICAL:** Do NOT mark a task as complete without verifying integration tests pass
6. Test manually in browser
7. Move to next task

New tasks may be added over time as the project evolves.

## What NOT To Do

- Don't add features not in the spec
- Don't aim for 100% test coverage
- Don't use external state libraries (Redux, Zustand, etc.)
- Don't optimize prematurely
- Don't add mobile-specific layouts
- Don't add keyboard shortcuts
- Don't deviate from the muted gold accent color
- Don't write inline comments (code should be self-explanatory with TypeScript types)
- Don't write JSDoc comment blocks
- Only add comments for genuinely weird edge cases that can't be made obvious through code
