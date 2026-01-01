# Roger Morse

A browser-based Morse code training application focused on listening practice. The app emphasizes audio-based learning where users listen to Morse code sequences and practice writing by hand, without interactive input validation.

## Features

### Practice Mode

Generate randomized Morse code exercises with customizable settings:
- Adjustable speed (6-20 WPM)
- Character and group spacing controls
- Multiple training sets including Koch Method progression
- Prefix/suffix support for structured practice

After completing an exercise, review your results with replay functionality:

### Glossary

Interactive reference for all Morse code characters:
- Visual display of dot-dash patterns
- Audio playback for each character
- Filterable by training sets
- Flip cards to reveal patterns

| Practice Configuration | Practice Review | Glossary |
|:----------------------:|:--------------:|:--------:|
| ![Practice Configuration](screenshots/01-practice-config.png) | ![Practice Review](screenshots/02-practice-review.png) | ![Glossary](screenshots/03-glossary.png) |

## Installation

### Prerequisites

- Node.js 20+
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone https://github.com/cowbellerina/roger-morse.git
cd roger-morse
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Mode

Start the development server with hot reload:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Production Build

Build the application for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Testing

### Unit Tests

Run unit tests with Vitest:

```bash
npm run test
```

Run tests in watch mode:

```bash
npm test -- --watch
```

### Integration Tests

Run Cypress tests headlessly:

```bash
npm run cypress:run
```

Open Cypress interactive test runner:

```bash
npm run cypress:open
```

## Technology Stack

- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS v4** for styling
- **Web Audio API** for Morse code generation
- **Vitest** for unit testing
- **Cypress** with Testing Library for integration tests

## Audio Details

- Frequency: 700 Hz sine wave
- Timing based on PARIS standard
- Configurable speed and spacing multipliers

## License

MIT License - see [LICENSE](LICENSE) file for details
