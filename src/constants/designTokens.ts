/**
 * Design System Tokens
 * 
 * Centralized design tokens for consistent styling across all widgets.
 * These tokens define the visual language of the CIA Compliance Manager.
 * 
 * @see docs/DESIGN_SYSTEM.md for usage guidelines
 */

/**
 * Spacing scale on a 4px baseline grid.
 *
 * Use these values for padding, margin, and gap properties. Tailwind exposes
 * them as `p-md`, `gap-sm`, `mb-lg`, etc. (see tailwind.config.ts).
 *
 * NOTE: Tailwind v4 also resolves sizing utilities against this scale, so
 * `max-w-md` or `w-lg` would become 12px/16px. Use numeric or arbitrary
 * values (e.g. `max-w-112`) for widths.
 */
export const SPACING = {
  /** 4px - Extra small spacing for tight layouts */
  xs: '4px',
  /** 8px - Small spacing for compact elements and card gaps */
  sm: '8px',
  /** 12px - Medium spacing, default card padding */
  md: '12px',
  /** 16px - Large spacing for section separation and widget padding */
  lg: '16px',
  /** 24px - Extra large spacing for major sections */
  xl: '24px',
  /** 40px - XXL spacing for page-level separation */
  xxl: '40px',
} as const;

/**
 * Typography scale for consistent text hierarchy
 * Sizes are in rem units for accessibility
 */
export const TYPOGRAPHY = {
  /** 0.75rem (12px) - Small labels and captions */
  caption: '0.75rem',
  /** 0.875rem (14px) - Body text, secondary content */
  body: '0.875rem',
  /** 1rem (16px) - Primary body text, base font size */
  bodyLarge: '1rem',
  /** 1.125rem (18px) - Subheadings */
  subheading: '1.125rem',
  /** 1.5rem (24px) - Section headings */
  heading: '1.5rem',
  /** 2rem (32px) - Page titles */
  title: '2rem',
  /** 2.5rem (40px) - Display text */
  display: '2.5rem',
} as const;

/**
 * Font weights for text emphasis
 */
export const FONT_WEIGHTS = {
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

/**
 * Line heights for optimal readability
 */
export const LINE_HEIGHTS = {
  tight: '1.25',
  normal: '1.5',
  relaxed: '1.75',
} as const;

/**
 * Semantic color system
 * These colors should be used based on meaning, not appearance
 *
 * Usage contract (enforced by designTokens.test.ts, WCAG 2.1 AA 4.5:1):
 * - `dark`  is readable as text on light surfaces
 * - `light` is readable as text on dark surfaces
 * - `main`  is a solid fill; white text is readable on every `main` except
 *   `warning`, which takes dark text
 * 
 * NOTE: Purple is reserved for the confidentiality component (see
 * ciaColorUtils.ts), so it is not used for general actions.
 */
export const SEMANTIC_COLORS = {
  /** Primary color for main actions and emphasis */
  primary: {
    light: '#93c5fd', // blue-300
    main: '#2563eb',  // blue-600
    dark: '#1d4ed8',  // blue-700
  },
  /** Success states, positive actions, completed items */
  success: {
    light: '#4ade80',
    main: '#15803d',
    dark: '#166534',
  },
  /** Warning states, caution, pending items */
  warning: {
    light: '#fcd34d',
    main: '#f59e0b',
    dark: '#92400e',
  },
  /** Error states, critical issues, destructive actions */
  error: {
    light: '#f87171',
    main: '#dc2626',
    dark: '#b91c1c',
  },
  /** Informational states, neutral emphasis (blue colors) */
  info: {
    light: '#60a5fa', // blue-400
    main: '#2563eb',  // blue-600
    dark: '#1d4ed8',  // blue-700
  },
  /** Neutral/secondary elements */
  neutral: {
    light: '#cbd5e1',
    main: '#64748b',
    dark: '#475569',
  },
} as const;

/**
 * Border radius values for consistent rounded corners.
 *
 * Nested surfaces step down one size (widget `lg` > card `md` > badge `sm`)
 * so inner corners stay concentric with outer ones.
 */
export const BORDER_RADIUS = {
  /** 0 - No rounding (sharp corners) */
  none: '0',
  /** 4px - Small rounding for buttons and badges */
  sm: '4px',
  /** 8px - Medium rounding for cards inside widgets */
  md: '8px',
  /** 12px - Large rounding for widget containers and dialogs */
  lg: '12px',
  /** 16px - Extra large rounding */
  xl: '16px',
  /** Full circle/pill shape */
  full: '9999px',
} as const;

/**
 * Shadow depths for elevation hierarchy
 * Use these to create visual depth and layering
 */
export const SHADOWS = {
  /** No shadow */
  none: 'none',
  /** 0 1px 2px - Subtle elevation */
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  /** 0 2px 8px - Card elevation */
  md: '0 2px 8px 0 rgba(0, 0, 0, 0.1)',
  /** 0 4px 16px - Elevated card */
  lg: '0 4px 16px 0 rgba(0, 0, 0, 0.15)',
  /** 0 8px 24px - Modal/overlay */
  xl: '0 8px 24px 0 rgba(0, 0, 0, 0.2)',
  /** 0 12px 32px - Maximum elevation */
  xxl: '0 12px 32px 0 rgba(0, 0, 0, 0.25)',
} as const;

/**
 * Transition durations for consistent animations
 */
export const TRANSITIONS = {
  /** 150ms - Fast transitions for small UI changes */
  fast: '150ms',
  /** 200ms - Normal transitions (default) */
  normal: '200ms',
  /** 300ms - Slow transitions for large movements */
  slow: '300ms',
} as const;

/**
 * Easing functions for smooth animations
 */
export const EASING = {
  /** Ease in and out */
  default: 'cubic-bezier(0.4, 0, 0.2, 1)',
  /** Ease in */
  in: 'cubic-bezier(0.4, 0, 1, 1)',
  /** Ease out */
  out: 'cubic-bezier(0, 0, 0.2, 1)',
  /** Sharp transition */
  sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
} as const;

/**
 * Z-index layers for consistent stacking order
 */
export const Z_INDEX = {
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
} as const;

/**
 * Widget-specific design tokens
 */
export const WIDGET_DESIGN = {
  /** Standard padding for widget containers */
  padding: SPACING.lg,
  /** Border radius for widget containers */
  borderRadius: BORDER_RADIUS.lg,
  /** Shadow for widget containers */
  shadow: SHADOWS.sm,
  /** Gap between widget sections */
  sectionGap: SPACING.lg,
  /** Header height */
  headerHeight: '48px',
  /** Header padding */
  headerPadding: SPACING.md,
  /** Content padding */
  contentPadding: SPACING.lg,
  /** Footer padding */
  footerPadding: SPACING.md,
} as const;

/**
 * Responsive breakpoints (matching TailwindCSS defaults)
 */
export const BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

/**
 * Helper function to get spacing value
 * @param size - Spacing size key
 * @returns Spacing value in pixels
 */
export function getSpacing(size: keyof typeof SPACING): string {
  return SPACING[size];
}

/**
 * Helper function to get typography value
 * @param size - Typography size key
 * @returns Font size in rem
 */
export function getTypography(size: keyof typeof TYPOGRAPHY): string {
  return TYPOGRAPHY[size];
}

/**
 * Helper function to get semantic color
 * @param type - Color type (primary, success, warning, error, info, neutral)
 * @param variant - Color variant (light, main, dark)
 * @returns Color hex value
 */
export function getSemanticColor(
  type: keyof typeof SEMANTIC_COLORS,
  variant: 'light' | 'main' | 'dark' = 'main'
): string {
  return SEMANTIC_COLORS[type][variant];
}

/**
 * Helper function to get shadow value
 * @param depth - Shadow depth
 * @returns Shadow CSS value
 */
export function getShadow(depth: keyof typeof SHADOWS): string {
  return SHADOWS[depth];
}

/**
 * Helper function to get border radius
 * @param size - Border radius size
 * @returns Border radius value
 */
export function getBorderRadius(size: keyof typeof BORDER_RADIUS): string {
  return BORDER_RADIUS[size];
}

/**
 * Widget-specific styling utilities
 * These helpers generate consistent className strings for common widget patterns
 * 
 * NOTE: These utilities are provided for convenience and future use. While all widgets
 * have been refactored to use design tokens via inline Tailwind classes, these helpers
 * can be adopted in future refactoring to further reduce code duplication and improve
 * maintainability. They are kept for forward compatibility and as reference patterns.
 */
export const WIDGET_STYLES = {
  /**
   * Get widget container classes
   * @returns Tailwind className string for widget containers
   */
  container: (): string => {
    return 'bg-white dark:bg-gray-800 rounded-md shadow-md border border-gray-200 dark:border-gray-700';
  },
  
  /**
   * Get widget header classes
   * @returns Tailwind className string for widget headers
   */
  header: (): string => {
    return 'flex items-center justify-between gap-md mb-md';
  },
  
  /**
   * Get widget section classes
   * @returns Tailwind className string for widget sections
   */
  section: (): string => {
    return 'mb-lg space-y-md';
  },
  
  /**
   * Get widget title classes
   * @returns Tailwind className string for widget titles
   */
  title: (): string => {
    return 'text-subheading font-semibold text-gray-800 dark:text-gray-100';
  },

  /**
   * Get widget subtitle classes
   * @returns Tailwind className string for widget subtitles
   */
  subtitle: (): string => {
    return 'text-body text-gray-600 dark:text-gray-400';
  },

  /**
   * Get widget content classes
   * @returns Tailwind className string for widget content areas
   */
  content: (): string => {
    return 'p-md space-y-md';
  },

  /**
   * Get card classes for nested content
   * @returns Tailwind className string for cards within widgets
   */
  card: (): string => {
    return 'p-md bg-gray-50 dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600';
  },

  /**
   * Get badge classes
   * @param variant - Color variant (primary, success, warning, error, info, neutral)
   * @returns Tailwind className string for badges
   */
  badge: (variant: keyof typeof SEMANTIC_COLORS = 'neutral'): string => {
    const variantClasses: Record<keyof typeof SEMANTIC_COLORS, string> = {
      primary: 'bg-primary text-white',
      success: 'bg-success text-white',
      warning: 'bg-warning text-gray-900',
      error: 'bg-error text-white',
      info: 'bg-info text-white',
      neutral: 'bg-neutral text-white',
    };
    return `inline-flex items-center px-sm py-xs text-caption font-medium rounded-sm ${variantClasses[variant]}`;
  },
} as const;

/**
 * Type exports for TypeScript support
 */
export type SpacingSize = keyof typeof SPACING;
export type TypographySize = keyof typeof TYPOGRAPHY;
export type SemanticColorType = keyof typeof SEMANTIC_COLORS;
export type ShadowDepth = keyof typeof SHADOWS;
export type BorderRadiusSize = keyof typeof BORDER_RADIUS;
