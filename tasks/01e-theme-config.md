# Task 1e: Theme Configuration

## Overview

Configure Tailwind CSS with a warm dark theme and muted gold accent color.

## Prerequisites

- Task 1d (Audio Engine) must be complete

## Steps

### 1. Install Tailwind CSS

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 2. Configure Tailwind

Update `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm dark background
        'bg-primary': '#1c1917',     // warm stone-900
        'bg-secondary': '#292524',   // warm stone-800
        'bg-tertiary': '#44403c',    // warm stone-700

        // Text colors
        'text-primary': '#fafaf9',   // warm stone-50
        'text-secondary': '#e7e5e4', // warm stone-200
        'text-tertiary': '#d6d3d1',  // warm stone-300

        // Muted gold accent
        'accent': {
          DEFAULT: '#ca8a04',        // yellow-600
          hover: '#eab308',          // yellow-500
          active: '#a16207',         // yellow-700
        },

        // Borders and dividers
        'border': '#57534e',         // warm stone-600
      },
    },
  },
  plugins: [],
}
```

### 3. Update Global Styles

Update `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-bg-primary text-text-primary;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  * {
    @apply border-border;
  }
}
```

### 4. Create Example Component

Update `src/App.tsx` to verify the theme:

```tsx
function App() {
  return (
    <div className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-4">Morse Code Trainer</h1>
      <p className="text-text-secondary mb-4">
        Warm dark theme with muted gold accent
      </p>
      <button className="px-4 py-2 bg-accent hover:bg-accent-hover rounded-md transition-colors">
        Example Button
      </button>
      <div className="mt-8 p-4 bg-bg-secondary rounded-lg border border-border">
        <p className="text-text-tertiary">Example card with border</p>
      </div>
    </div>
  );
}

export default App;
```

### 5. Verify Theme

Run `npm run dev` and check:
- Background is warm dark (brownish/stone tones, not pure gray)
- Text is warm off-white (not pure white)
- Accent color is muted gold (not orange, not bright yellow)
- Good contrast ratios (text is readable)
- Hover states work on buttons

## Acceptance Criteria

- [ ] Tailwind CSS is installed and configured
- [ ] `tailwind.config.js` includes warm dark color palette
- [ ] Accent color is muted gold (#ca8a04 or similar)
- [ ] Global styles apply warm dark theme
- [ ] Background colors are warm stone tones (not pure gray)
- [ ] Text has good contrast against background
- [ ] Example button shows muted gold accent
- [ ] Hover states work correctly
- [ ] `npm run dev` shows themed interface
- [ ] `npm run build` completes without errors

## Design Notes

**Color Rationale:**
- Background: Stone-900 (#1c1917) provides warm, professional dark base
- Accent: Yellow-600 (#ca8a04) is muted gold - not too bright, not orange
- Borders: Stone-600 (#57534e) maintains warmth and subtlety

**Contrast Ratios:**
- Text primary on bg-primary: ~18:1 (excellent)
- Accent on bg-primary: ~4.5:1 (passes WCAG AA)

You may adjust the exact shades if needed, but maintain:
- Warm undertones (stone/brown, not pure gray/blue)
- Muted gold accent (not orange, not bright yellow)
- Professional, minimal aesthetic

## Next Steps

After completion, Task 1 is complete! All project infrastructure is in place. Proceed to Task 2 for building UI components.
