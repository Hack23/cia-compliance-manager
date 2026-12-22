[**CIA Compliance Manager — Markdown Documentation v1.1.175**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [constants/designTokens](../README.md) / BORDER\_RADIUS

# Variable: BORDER\_RADIUS

> `const` **BORDER\_RADIUS**: `object`

Defined in: [constants/designTokens.ts:133](https://github.com/Hack23/cia-compliance-manager/blob/bc027cbf03b7c4bdce030fe083ca41028f2e0abd/src/constants/designTokens.ts#L133)

Border radius values for consistent rounded corners.

Nested surfaces step down one size (widget `lg` > card `md` > badge `sm`)
so inner corners stay concentric with outer ones.

## Type Declaration

### none

> `readonly` **none**: `"0"` = `'0'`

0 - No rounding (sharp corners)

### sm

> `readonly` **sm**: `"4px"` = `'4px'`

4px - Small rounding for buttons and badges

### md

> `readonly` **md**: `"8px"` = `'8px'`

8px - Medium rounding for cards inside widgets

### lg

> `readonly` **lg**: `"12px"` = `'12px'`

12px - Large rounding for widget containers and dialogs

### xl

> `readonly` **xl**: `"16px"` = `'16px'`

16px - Extra large rounding

### full

> `readonly` **full**: `"9999px"` = `'9999px'`

Full circle/pill shape
