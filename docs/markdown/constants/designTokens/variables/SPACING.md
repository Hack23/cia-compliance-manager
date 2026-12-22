[**CIA Compliance Manager — Markdown Documentation v1.1.175**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [constants/designTokens](../README.md) / SPACING

# Variable: SPACING

> `const` **SPACING**: `object`

Defined in: [constants/designTokens.ts:20](https://github.com/Hack23/cia-compliance-manager/blob/bc027cbf03b7c4bdce030fe083ca41028f2e0abd/src/constants/designTokens.ts#L20)

Spacing scale on a 4px baseline grid.

Use these values for padding, margin, and gap properties. Tailwind exposes
them as `p-md`, `gap-sm`, `mb-lg`, etc. (see tailwind.config.ts).

NOTE: Tailwind v4 also resolves sizing utilities against this scale, so
`max-w-md` or `w-lg` would become 12px/16px. Use numeric or arbitrary
values (e.g. `max-w-112`) for widths.

## Type Declaration

### xs

> `readonly` **xs**: `"4px"` = `'4px'`

4px - Extra small spacing for tight layouts

### sm

> `readonly` **sm**: `"8px"` = `'8px'`

8px - Small spacing for compact elements and card gaps

### md

> `readonly` **md**: `"12px"` = `'12px'`

12px - Medium spacing, default card padding

### lg

> `readonly` **lg**: `"16px"` = `'16px'`

16px - Large spacing for section separation and widget padding

### xl

> `readonly` **xl**: `"24px"` = `'24px'`

24px - Extra large spacing for major sections

### xxl

> `readonly` **xxl**: `"40px"` = `'40px'`

40px - XXL spacing for page-level separation
