[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [hooks/useSecurityLevelState](../README.md) / isSecurityLevelState

# Function: isSecurityLevelState()

> **isSecurityLevelState**(`value`): `value is SecurityLevelState`

Defined in: [hooks/useSecurityLevelState.ts:131](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/hooks/useSecurityLevelState.ts#L131)

Type guard for a persisted SecurityLevelState value.

Used to validate localStorage payloads before they are trusted:
every component level must be a recognised security level.

## Parameters

### value

`unknown`

## Returns

`value is SecurityLevelState`
