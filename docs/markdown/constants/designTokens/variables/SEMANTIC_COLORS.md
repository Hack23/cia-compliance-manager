[**CIA Compliance Manager — Markdown Documentation v1.1.175**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [constants/designTokens](../README.md) / SEMANTIC\_COLORS

# Variable: SEMANTIC\_COLORS

> `const` **SEMANTIC\_COLORS**: `object`

Defined in: [constants/designTokens.ts:88](https://github.com/Hack23/cia-compliance-manager/blob/bc027cbf03b7c4bdce030fe083ca41028f2e0abd/src/constants/designTokens.ts#L88)

Semantic color system
These colors should be used based on meaning, not appearance

Usage contract (enforced by designTokens.test.ts, WCAG 2.1 AA 4.5:1):
- `dark`  is readable as text on light surfaces
- `light` is readable as text on dark surfaces
- `main`  is a solid fill; white text is readable on every `main` except
  `warning`, which takes dark text

NOTE: Purple is reserved for the confidentiality component (see
ciaColorUtils.ts), so it is not used for general actions.

## Type Declaration

### primary

> `readonly` **primary**: `object`

Primary color for main actions and emphasis

#### primary.light

> `readonly` **light**: `"#93c5fd"` = `'#93c5fd'`

#### primary.main

> `readonly` **main**: `"#2563eb"` = `'#2563eb'`

#### primary.dark

> `readonly` **dark**: `"#1d4ed8"` = `'#1d4ed8'`

### success

> `readonly` **success**: `object`

Success states, positive actions, completed items

#### success.light

> `readonly` **light**: `"#4ade80"` = `'#4ade80'`

#### success.main

> `readonly` **main**: `"#15803d"` = `'#15803d'`

#### success.dark

> `readonly` **dark**: `"#166534"` = `'#166534'`

### warning

> `readonly` **warning**: `object`

Warning states, caution, pending items

#### warning.light

> `readonly` **light**: `"#fcd34d"` = `'#fcd34d'`

#### warning.main

> `readonly` **main**: `"#f59e0b"` = `'#f59e0b'`

#### warning.dark

> `readonly` **dark**: `"#92400e"` = `'#92400e'`

### error

> `readonly` **error**: `object`

Error states, critical issues, destructive actions

#### error.light

> `readonly` **light**: `"#f87171"` = `'#f87171'`

#### error.main

> `readonly` **main**: `"#dc2626"` = `'#dc2626'`

#### error.dark

> `readonly` **dark**: `"#b91c1c"` = `'#b91c1c'`

### info

> `readonly` **info**: `object`

Informational states, neutral emphasis (blue colors)

#### info.light

> `readonly` **light**: `"#60a5fa"` = `'#60a5fa'`

#### info.main

> `readonly` **main**: `"#2563eb"` = `'#2563eb'`

#### info.dark

> `readonly` **dark**: `"#1d4ed8"` = `'#1d4ed8'`

### neutral

> `readonly` **neutral**: `object`

Neutral/secondary elements

#### neutral.light

> `readonly` **light**: `"#cbd5e1"` = `'#cbd5e1'`

#### neutral.main

> `readonly` **main**: `"#64748b"` = `'#64748b'`

#### neutral.dark

> `readonly` **dark**: `"#475569"` = `'#475569'`
