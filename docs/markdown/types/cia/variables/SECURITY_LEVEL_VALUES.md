[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [types/cia](../README.md) / SECURITY\_LEVEL\_VALUES

# Variable: SECURITY\_LEVEL\_VALUES

> `const` **SECURITY\_LEVEL\_VALUES**: `Record`\<[`SecurityLevel`](../type-aliases/SecurityLevel.md), `number`\>

Defined in: [types/cia.ts:48](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L48)

Numeric values (0-4) for each security level.

This is the single canonical level-to-value mapping for the whole
codebase. Other modules (utils/levelValuesUtils, constants/securityLevels,
utils/securityLevelUtils, types/cia.utility) re-export or delegate to the
helpers below instead of defining their own copies.
