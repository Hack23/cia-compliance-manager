[**CIA Compliance Manager — Markdown Documentation v1.1.176**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [constants/designTokens](../README.md) / WIDGET\_STYLES

# Variable: WIDGET\_STYLES

> `const` **WIDGET\_STYLES**: `object`

Defined in: [constants/designTokens.ts:298](https://github.com/Hack23/cia-compliance-manager/blob/e54e5adaedc9a20f23871c3755e331c7b3f804df/src/constants/designTokens.ts#L298)

Widget-specific styling utilities
These helpers generate consistent className strings for common widget patterns

NOTE: These utilities are provided for convenience and future use. While all widgets
have been refactored to use design tokens via inline Tailwind classes, these helpers
can be adopted in future refactoring to further reduce code duplication and improve
maintainability. They are kept for forward compatibility and as reference patterns.

## Type Declaration

### container

> `readonly` **container**: () => `string`

Get widget container classes

#### Returns

`string`

Tailwind className string for widget containers

### header

> `readonly` **header**: () => `string`

Get widget header classes

#### Returns

`string`

Tailwind className string for widget headers

### section

> `readonly` **section**: () => `string`

Get widget section classes

#### Returns

`string`

Tailwind className string for widget sections

### title

> `readonly` **title**: () => `string`

Get widget title classes

#### Returns

`string`

Tailwind className string for widget titles

### subtitle

> `readonly` **subtitle**: () => `string`

Get widget subtitle classes

#### Returns

`string`

Tailwind className string for widget subtitles

### content

> `readonly` **content**: () => `string`

Get widget content classes

#### Returns

`string`

Tailwind className string for widget content areas

### card

> `readonly` **card**: () => `string`

Get card classes for nested content

#### Returns

`string`

Tailwind className string for cards within widgets

### badge

> `readonly` **badge**: (`variant`) => `string`

Get badge classes

#### Parameters

##### variant?

`"error"` \| `"success"` \| `"warning"` \| `"info"` \| `"neutral"` \| `"primary"` = `'neutral'`

Color variant (primary, success, warning, error, info, neutral)

#### Returns

`string`

Tailwind className string for badges
