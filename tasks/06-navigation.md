# Task 6: Navigation & Polish

## Overview

Implement tab navigation between Practice and Glossary views. Polish all components for a professional appearance using the existing warm color scheme.

## Design Decisions

- Tab state is NOT persisted to localStorage (always defaults to Practice on reload)
- View state (settings, filters) maintained while switching tabs if feasible, but can be simplified if complex
- No app title/header needed (just tabs)
- Layout width: Use best judgment for CSS classes (max-w-4xl is a suggestion, not requirement)
- No separate Button component needed at this stage
- Keep existing warm color scheme defined in `src/index.css`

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

## 6.3 Theme Review

The existing warm color scheme in `src/index.css` uses Tailwind v4's `@theme` directive:

```css
@theme {
  --color-bg-primary: #1c1917;      /* warm dark background */
  --color-bg-secondary: #292524;    /* slightly lighter surface */
  --color-bg-tertiary: #44403c;     /* tertiary surface */
  --color-text-primary: #fafaf9;    /* warm white text */
  --color-text-secondary: #e7e5e4;  /* muted text */
  --color-text-tertiary: #d6d3d1;   /* very muted text */
  --color-accent: #ca8a04;          /* warm gold accent */
  --color-accent-hover: #eab308;    /* lighter on hover */
  --color-accent-active: #a16207;   /* darker when active */
  --color-border: #57534e;          /* subtle borders */
}
```

**No changes needed** - this color scheme is already cohesive and professional. Use these existing color classes throughout all components.

## 6.4 Component Polish

Review all components for consistency:

**Buttons:**
- Use existing accent color for primary actions
- Consistent padding and border-radius throughout
- Clear hover/focus/active states
- Use `bg-accent`, `hover:bg-accent-hover`, `active:bg-accent-active` classes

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

`src/index.css` already has appropriate global styles:
- Background color applied to body (`--color-bg-primary`)
- Default text color set (`--color-text-primary`)
- System font stack configured
- Border color default set

**No changes needed** unless additional global styles are discovered during implementation.

## Files to Create/Modify

**Create:**
- `src/components/common/Tabs.tsx`
- `cypress/e2e/navigation.cy.ts`

**Modify:**
- `src/App.tsx` - tab navigation
- Various components - style polish and consistency refinements

## Acceptance Criteria

- [ ] Two tabs visible at top of app (Practice selected by default)
- [ ] Clicking tabs switches views
- [ ] Active tab visually distinct
- [ ] All colors use existing warm dark theme
- [ ] All interactive elements have hover/focus states
- [ ] Typography consistent throughout
- [ ] Spacing comfortable and consistent
- [ ] Professional, minimal appearance
- [ ] No visual clutter
- [ ] Works well at 1024px - 1920px widths
- [ ] App builds without errors
- [ ] All integration tests pass (existing + new navigation tests)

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
