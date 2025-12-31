# Task 6: Navigation & Polish

## Overview

Implement tab navigation between Practice and Glossary views. Finalize the theme and polish all components for a professional appearance.

## 6.1 Tab Navigation

Create `src/components/common/Tabs.tsx`:
- Two tabs: "Practice" and "Glossary"
- Clean, minimal design
- Active tab clearly indicated (underline, background, or similar)
- Keyboard accessible

## 6.2 App Layout

Update `src/App.tsx`:
- Tabs at top
- Selected view renders below
- Consistent padding/margins
- Maximum content width (e.g., `max-w-4xl` centered)

```tsx
<div className="min-h-screen bg-background">
  <div className="max-w-4xl mx-auto p-6">
    <Tabs active={tab} onChange={setTab} />
    {tab === 'practice' && <PracticeView />}
    {tab === 'glossary' && <GlossaryView />}
  </div>
</div>
```

## 6.3 Theme Finalization

Update `tailwind.config.js` with cohesive warm dark palette using the `extend` pattern to preserve default Tailwind colors:

```js
module.exports = {
  // ... other config
  theme: {
    extend: {
      colors: {
        background: '#1c1917',    // warm dark (stone-950 area)
        surface: '#292524',       // slightly lighter (stone-800 area)
        border: '#44403c',        // subtle border (stone-700 area)
        text: {
          primary: '#fafaf9',     // warm white (stone-50)
          secondary: '#a8a29e',   // muted (stone-400)
          dimmed: '#78716c',      // very muted (stone-500)
        },
        accent: {
          DEFAULT: '#14b8a6',     // teal-500 (or choose another non-orange)
          hover: '#0d9488',       // teal-600
        }
      }
    }
  }
}
```

**Note:** Using `extend` preserves default Tailwind colors (red, blue, etc.) which may be useful during development.

Adjust colors as needed for visual cohesion.

## 6.4 Component Polish

Review all components for consistency:

**Buttons (`src/components/common/Button.tsx` if needed):**
- Primary variant (accent color)
- Secondary variant (subtle/ghost)
- Consistent padding, border-radius
- Clear hover/focus/active states

**Inputs & Sliders:**
- Dark theme compatible
- Clear focus rings
- Consistent border-radius

**Character Cards:**
- Subtle border or shadow
- Smooth flip animation
- Consistent sizing in grid

**Filter Bar:**
- Toggle states clearly visible
- Compact but readable
- Good spacing between toggles

**Config Panel:**
- Logical grouping of settings
- Clear labels
- Consistent spacing

## 6.5 Typography

- System font stack or clean sans-serif
- Consistent scale: headings, body, small
- Morse patterns use monospace
- Good line height for readability

## 6.6 Global Styles

Update `src/index.css`:
- Apply background color to body
- Set default text color
- Any global resets needed

## Files to Create/Modify

**Create:**
- `src/components/common/Tabs.tsx`
- `src/components/common/Button.tsx` (if needed)

**Modify:**
- `src/App.tsx` - tab navigation
- `tailwind.config.js` - color palette
- `src/index.css` - global styles
- Various components - style refinements

## Acceptance Criteria

- [ ] Two tabs visible at top of app
- [ ] Clicking tabs switches views
- [ ] Active tab visually distinct
- [ ] All colors follow warm dark theme
- [ ] Accent color is NOT orange
- [ ] All interactive elements have hover/focus states
- [ ] Typography consistent throughout
- [ ] Spacing comfortable and consistent
- [ ] Professional, minimal appearance
- [ ] No visual clutter
- [ ] Works well at 1024px - 1920px widths
- [ ] App builds without errors
- [ ] Integration tests pass

## Testing

### Integration Tests (Cypress)

Create `cypress/e2e/navigation.cy.ts`:
- Test app loads with Practice tab active by default
- Test clicking Glossary tab shows Glossary view
- Test clicking Practice tab shows Practice view
- Test tab state is visually distinct (active vs inactive)

Also verify all existing tests still pass after polish changes.

## Polish Checklist

Walk through the entire app and verify:
- [ ] All text readable with good contrast
- [ ] Interactive elements obviously clickable
- [ ] Dimmed states visible but clearly inactive
- [ ] Consistent border-radius throughout
- [ ] No jarring color jumps
- [ ] Animations smooth (flip, transitions)
- [ ] Focus states visible for keyboard nav
