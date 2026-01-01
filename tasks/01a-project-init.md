# Task 1a: Project Initialization

## Overview

Initialize the Vite + React + TypeScript project and create the basic folder structure.

## Requirements

- Node.js 20+
- npm as package manager

## Steps

### 1. Create Vite Project

```bash
npm create vite@latest . -- --template react-ts
npm install
```

### 2. Create Project Structure

Create the following directories:

```
src/
├── components/
│   ├── common/
│   ├── practice/
│   └── glossary/
├── hooks/
├── lib/
├── types/
├── App.tsx
├── main.tsx
└── index.css
```

### 3. Verify Setup

- `npm run dev` should start the development server
- App should load in browser at `http://localhost:5173`

## Acceptance Criteria

- [ ] Vite project is initialized with React + TypeScript template
- [ ] All required directories are created
- [ ] `npm run dev` starts successfully
- [ ] `npm run build` completes without errors
- [ ] TypeScript strict mode is enabled in `tsconfig.json`

## Next Steps

After completion, proceed to Task 1b (Testing Setup).
