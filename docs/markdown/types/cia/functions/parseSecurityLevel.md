[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [types/cia](../README.md) / parseSecurityLevel

# Function: parseSecurityLevel()

> **parseSecurityLevel**(`value`): [`SecurityLevel`](../type-aliases/SecurityLevel.md) \| `undefined`

Defined in: [types/cia.ts:67](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L67)

Parse an unknown value into a SecurityLevel.

Accepts the canonical level names case-insensitively,ignoring surrounding
whitespace and treating underscores/hyphens in "Very High" as spaces.
The alias "medium" is accepted for "Moderate" for compatibility with
external data sources.

## Parameters

### value

`unknown`

Value to parse

## Returns

[`SecurityLevel`](../type-aliases/SecurityLevel.md) \| `undefined`

The parsed SecurityLevel, or undefined if not recognised
