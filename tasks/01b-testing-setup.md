# Task 1b: Testing Setup

## Overview

Configure Cypress for integration testing and Vitest for unit testing.

## Prerequisites

- Task 1a (Project Initialization) must be complete

## Steps

### 1. Install Vitest

```bash
npm install -D vitest @vitest/ui
```

Add test script to `package.json`:

```json
{
  "scripts": {
    "test": "vitest"
  }
}
```

Configure Vitest in `vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
  },
})
```

### 2. Install Cypress and Testing Library

```bash
npm install -D cypress @testing-library/cypress
```

Initialize Cypress:

```bash
npx cypress open
```

This creates the `cypress/` directory structure.

Add Cypress scripts to `package.json`:

```json
{
  "scripts": {
    "cypress:open": "cypress open",
    "cypress:run": "cypress run"
  }
}
```

Configure Testing Library in `cypress/support/commands.ts`:

```typescript
import '@testing-library/cypress/add-commands'
```

### 3. Create Test Directories

```
cypress/
├── e2e/
├── fixtures/
└── support/
```

### 4. Verify Setup

Create a simple test file `src/lib/example.test.ts`:

```typescript
import { describe, it, expect } from 'vitest'

describe('Example test', () => {
  it('should pass', () => {
    expect(1 + 1).toBe(2)
  })
})
```

Run: `npm run test`

## Acceptance Criteria

- [ ] Vitest is installed and configured
- [ ] `npm run test` runs successfully
- [ ] Cypress is installed and configured
- [ ] `npm run cypress:open` opens Cypress
- [ ] @testing-library/cypress is available
- [ ] Example test passes

## Next Steps

After completion, proceed to Task 1c (Types and Data).
