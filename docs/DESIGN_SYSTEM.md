# Design System Documentation

**Version:** 2.0.0  
**Last Updated:** 2026-12-22  
**Status:** Active

## Overview

The CIA Compliance Manager design system provides a comprehensive set of design tokens, components, and guidelines to ensure visual consistency and maintainability across all 12 widgets and application interfaces.

### Goals

- **Consistency**: Unified visual language across all widgets
- **Maintainability**: Centralized design decisions for easy updates
- **Accessibility**: WCAG 2.1 AA compliant color contrasts and interactions
- **Developer Experience**: Type-safe, well-documented design tokens
- **Performance**: Optimized for fast rendering and small bundle size

## Architecture

```
Design System
├── Design Tokens (src/constants/designTokens.ts)
│   ├── Spacing
│   ├── Typography
│   ├── Colors
│   ├── Shadows
│   └── Transitions
├── TailwindCSS Configuration (tailwind.config.ts)
│   └── Extended theme with design tokens
├── CSS Variables (src/styles/variables.css)
│   └── Runtime theming support
├── Stylesheets (src/index.css imports src/styles/*.css into cascade layers)
│   ├── base.css: element defaults
│   ├── layout.css: page shell and dashboard grid
│   └── components.css: widget chrome
└── Common Components (src/components/common/)
    ├── WidgetContainer
    ├── CIAComponentCard, SecurityLevelControl
    ├── Disclosure, TabContainer, Pagination
    ├── KeyValuePair, MetricCard, ProgressBar
    └── StatusBadge, RiskLevelBadge, SecurityLevelIndicator
```

Tailwind v4 does not read `tailwind.config.ts` on its own. `src/index.css` loads it with `@config`, and every `@import` must come before that line or browsers drop the imported file. Keep custom CSS inside a cascade layer; unlayered rules override every utility.

## Design Tokens

Design tokens are the atomic elements of our design system, stored in `src/constants/designTokens.ts`.

### Spacing Scale

Following a 4px grid for consistent alignment:

| Token | Value | Usage |
|-------|-------|-------|
| `xs` | 4px | Tight spacing, small gaps |
| `sm` | 8px | Compact elements, list items |
| `md` | 12px | Card padding |
| `lg` | 16px | Widget padding, section separation |
| `xl` | 24px | Major sections |
| `xxl` | 40px | Page-level spacing |

**Example Usage:**
```typescript
import { SPACING, getSpacing } from '@/constants/designTokens';

// Direct usage
const padding = SPACING.md; // "12px"

// Helper function
const margin = getSpacing('lg'); // "16px"
```

**TailwindCSS Classes:**
```tsx
<div className="p-md gap-lg">
  <div className="mb-sm">Content</div>
</div>
```

### Typography Scale

Responsive typography using rem units:

| Token | Size (rem) | Size (px) | Usage |
|-------|-----------|-----------|-------|
| `caption` | 0.75rem | 12px | Labels, timestamps |
| `body` | 0.875rem | 14px | Secondary text |
| `bodyLarge` | 1rem | 16px | Primary body text |
| `subheading` | 1.125rem | 18px | Subheadings |
| `heading` | 1.5rem | 24px | Section headings |
| `title` | 2rem | 32px | Page titles |
| `display` | 2.5rem | 40px | Hero text |

**Font Weights:**
- `normal`: 400 - Regular body text
- `medium`: 500 - Emphasized text
- `semibold`: 600 - Headings
- `bold`: 700 - Strong emphasis

**Line Heights:**
- `tight`: 1.25 - Headings, display text
- `normal`: 1.5 - Body text (default)
- `relaxed`: 1.75 - Long-form content

**Example Usage:**
```typescript
import { TYPOGRAPHY, FONT_WEIGHTS } from '@/constants/designTokens';

const titleStyle = {
  fontSize: TYPOGRAPHY.heading,
  fontWeight: FONT_WEIGHTS.semibold,
  lineHeight: LINE_HEIGHTS.tight,
};
```

**TailwindCSS Classes:**
```tsx
<h2 className="text-heading font-semibold">Section Heading</h2>
<p className="text-body font-normal">Body text content</p>
<span className="text-caption">Helper text</span>
```

### Semantic Colors

Colors are organized by semantic meaning. Each shade has one job:

- `main`: fills behind white text (`warning` takes dark text)
- `dark`: text on light backgrounds
- `light`: text on dark backgrounds

| Color | Light | Main | Dark | Usage |
|-------|-------|------|------|-------|
| `primary` | `#93c5fd` | `#2563eb` | `#1d4ed8` | Actions, links, selection |
| `success` | `#4ade80` | `#15803d` | `#166534` | Completed, on track |
| `warning` | `#fcd34d` | `#f59e0b` | `#92400e` | Needs attention |
| `error` | `#f87171` | `#dc2626` | `#b91c1c` | Failures, critical issues |
| `info` | `#60a5fa` | `#2563eb` | `#1d4ed8` | Neutral information |
| `neutral` | `#cbd5e1` | `#64748b` | `#475569` | Secondary elements |

`designTokens.test.ts` checks these pairs against WCAG AA, so a token change that breaks contrast fails the build.

### CIA Component Colors

Each component keeps one color in every widget: confidentiality is purple, integrity green, and availability blue. Do not use purple for anything else. Get the classes from `getCIAColors()` in `src/utils/ciaColorUtils.ts`, or use `CIAComponentCard`, and list components in `CIA_COMPONENTS` order.

**Example Usage:**
```typescript
import { SEMANTIC_COLORS, getSemanticColor } from '@/constants/designTokens';

// Direct usage
const primaryColor = SEMANTIC_COLORS.primary.main;

// Helper function
const successColor = getSemanticColor('success', 'main');
```

**TailwindCSS Classes:**
```tsx
<button className="bg-primary text-white hover:bg-primary-dark">
  Primary Action
</button>
<span className="text-success-dark dark:text-success-light">Success text</span>
<span className="text-error-dark dark:text-error-light">Error text</span>
```

### Border Radius

Consistent rounded corners for visual harmony:

| Token | Value | Usage |
|-------|-------|-------|
| `none` | 0 | Sharp edges |
| `sm` | 4px | Tags |
| `md` | 8px | Cards inside widgets, inputs, buttons |
| `lg` | 12px | Widgets |
| `xl` | 16px | Large containers |
| `full` | 9999px | Pills, avatars |

**TailwindCSS Classes:**
```tsx
<div className="rounded-md">Card</div>
<button className="rounded-sm">Button</button>
<span className="rounded-full">Badge</span>
```

### Shadows

Shadow depths create visual hierarchy:

| Token | Value | Usage |
|-------|-------|-------|
| `none` | none | Flat elements |
| `sm` | 0 1px 2px | Widgets (default) |
| `md` | 0 2px 8px | Hovered cards |
| `lg` | 0 4px 16px | Elevated cards |
| `xl` | 0 8px 24px | Modals |
| `xxl` | 0 12px 32px | Maximum elevation |

**TailwindCSS Classes:**
```tsx
<div className="shadow-md">Card with elevation</div>
<div className="shadow-lg hover:shadow-xl">Elevated on hover</div>
```

### Transitions

Consistent animation durations:

| Token | Value | Usage |
|-------|-------|-------|
| `fast` | 150ms | Small UI changes |
| `normal` | 200ms | Default transitions |
| `slow` | 300ms | Large movements |

**Easing Functions:**
- `default`: `cubic-bezier(0.4, 0, 0.2, 1)` - Ease in-out
- `in`: `cubic-bezier(0.4, 0, 1, 1)` - Ease in
- `out`: `cubic-bezier(0, 0, 0.2, 1)` - Ease out
- `sharp`: `cubic-bezier(0.4, 0, 0.6, 1)` - Sharp transition

**TailwindCSS Classes:**
```tsx
<button className="transition-all duration-normal ease-default hover:scale-105">
  Button with hover effect
</button>
```

## Widget Design Patterns

### Standard Widget Structure

`WidgetContainer` supplies the border, padding, `h2` title, scrolling body, loading state, and error state. Do not add those in the widget.

```tsx
<WidgetErrorBoundary widgetName="Cost Estimation">
  <WidgetContainer title={WIDGET_TITLES.COST_ESTIMATION} icon="💰" testId={testId}>
    <div className="space-y-lg">
      <section aria-labelledby="cost-summary-heading">
        <h3 id="cost-summary-heading" className={WidgetClasses.subheading}>
          Cost Summary
        </h3>
        <div className={WidgetClasses.grid2Cols}>
          <KeyValuePair label="CAPEX (upfront)" value="$45,000" />
          <KeyValuePair label="OPEX (ongoing)" value="$15,000" />
        </div>
      </section>
    </div>
  </WidgetContainer>
</WidgetErrorBoundary>
```

### Shared Components

| Need | Component |
|------|-----------|
| Content about one CIA component | `CIAComponentCard` |
| Level selector | `SecurityLevelControl` |
| Labelled value | `KeyValuePair`, `MetricCard` |
| Score, level, or complexity bar | `ProgressBar` |
| Expandable section | `Disclosure` |
| Tabs | `TabContainer` |
| Paged list | `Pagination` |
| Status, risk, or level label | `StatusBadge`, `RiskLevelBadge`, `SecurityLevelIndicator` |

### One Source per Value

Widgets must agree with each other. Use `getOverallRiskLevel()`, `calculateRiskScore()`, and `getImplementationComplexity()` from `src/utils/riskUtils.ts` instead of calculating these values in a widget.

## Responsive Design

The dashboard has 1 column, 2 from 768px, and 3 from 1200px. On desktop, a widget is at most one screen tall and scrolls inside.

A widget's width does not follow the viewport's, so use container variants inside widgets. `.widget-body` is the container.

```tsx
<div className="grid grid-cols-1 gap-sm @md:grid-cols-2">
```

Viewport variants such as `md:` are only for the page shell.

## Accessibility

### Color Contrast

All color combinations meet WCAG 2.1 AA standards:

- **Normal text**: Minimum contrast ratio of 4.5:1
- **Large text**: Minimum contrast ratio of 3:1
- **UI components**: Minimum contrast ratio of 3:1
- **Touch targets**: At least 44px high and wide (`min-h-11 min-w-11`)

### Focus States

`base.css` gives every focusable element a visible outline. Do not remove it with `focus:outline-none`.

### Semantic HTML

Use appropriate HTML elements:
- `<button>` for actions
- `<a>` for navigation
- `<input>` for form inputs
- Proper heading hierarchy (h1, h2, h3, etc.)

## Dark Mode

The design system supports dark mode through CSS variables and TailwindCSS dark mode utilities.

### Dark Mode Classes

```tsx
<div className="bg-white dark:bg-gray-800 text-black dark:text-white">
  Theme-aware content
</div>
```

### CSS Variables

CSS variables automatically update based on theme:

```css
:root {
  --primary-color: #0066cc;
  --background-color: #f8f9fc;
}

.dark {
  --primary-color: #2b8aff;
  --background-color: #161b22;
}
```

## Implementation Guide

### 1. Import Design Tokens

```typescript
// Import specific tokens
import { SPACING, TYPOGRAPHY, SEMANTIC_COLORS } from '@/constants/designTokens';

// Import helper functions
import { getSpacing, getTypography, getSemanticColor } from '@/constants/designTokens';
```

### 2. Use TailwindCSS Classes

Prefer TailwindCSS utility classes for consistent styling:

```tsx
<div className="p-md rounded-md shadow-md bg-white">
  <h2 className="text-heading font-semibold mb-sm">Title</h2>
  <p className="text-body">Content</p>
</div>
```

### 3. Inline Styles (When Necessary)

For dynamic values, use design tokens:

```typescript
const dynamicStyle = {
  padding: SPACING.md,
  fontSize: TYPOGRAPHY.body,
  color: getSemanticColor('primary', 'main'),
};
```

### 4. Testing

Ensure design system consistency in tests:

```typescript
import { SPACING, SEMANTIC_COLORS } from '@/constants/designTokens';

it('should apply correct spacing', () => {
  const element = screen.getByTestId('my-element');
  expect(element).toHaveStyle({ padding: SPACING.md });
});
```

## Widget Checklist

Use this checklist when updating widgets to the design system:

- [ ] Replace hardcoded spacing with design tokens
- [ ] Use semantic colors instead of arbitrary hex values
- [ ] Apply consistent typography scale
- [ ] Use standard border radius values
- [ ] Apply appropriate shadows for elevation
- [ ] Add consistent transitions to interactive elements
- [ ] Ensure proper focus states
- [ ] Test in dark mode
- [ ] Verify responsive behavior
- [ ] Check accessibility (color contrast, keyboard navigation)

## Examples

### Before (Inconsistent)

```tsx
<div style={{ padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
  <h2 style={{ fontSize: '22px', marginBottom: '15px' }}>Title</h2>
  <p style={{ fontSize: '14px', color: '#666' }}>Content</p>
  <button style={{ backgroundColor: '#007bff', padding: '8px 16px' }}>
    Action
  </button>
</div>
```

### After (Consistent)

```tsx
import { WIDGET_DESIGN } from '@/constants/designTokens';

<div className="p-lg rounded-md shadow-md">
  <h2 className="text-heading font-semibold mb-md">Title</h2>
  <p className="text-body text-neutral">Content</p>
  <button className="px-md py-sm bg-primary text-white rounded-sm hover:bg-primary-dark transition-normal">
    Action
  </button>
</div>
```

## Resources

### Files
- **Design Tokens**: `src/constants/designTokens.ts`
- **TailwindCSS Config**: `tailwind.config.ts`
- **CSS Variables**: `src/styles/variables.css`
- **Widget Container**: `src/components/common/WidgetContainer.tsx`

### References
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Material Design System](https://material.io/design/foundation)

## Changelog

### Version 2.0.0 (2026-12-22)
- Tailwind now loads the design tokens; the token classes had no effect before
- Denser spacing scale and AA-contrast semantic colors
- Added `CIAComponentCard`, `SecurityLevelControl`, `Disclosure`, `ProgressBar`, and `Pagination`
- Widgets use container variants instead of viewport breakpoints

### Version 1.0.0 (2025-12-25)
- Initial design system implementation
- Created centralized design tokens
- Extended TailwindCSS configuration
- Documented all design patterns and guidelines
- Applied to all 11 widgets across 4 categories

---

**Maintained by:** TypeScript React Agent  
**Last Review:** 2026-12-22
